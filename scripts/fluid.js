/* ==========================================================================
   ORIGINAL WEBGL STABLE FLUIDS ENGINE (JOS STAM NAVIER-STOKES)
   Tuned for Archival Obsidian + Warm Ivory / Champagne / Vermilion Ink
   Zero external dependencies · WebGL2 / WebGL1 compatible · 60fps
   ========================================================================== */

(function () {
    'use strict';

    const canvas = document.getElementById('fluidCanvas');
    if (!canvas) return;
    const hero = canvas.closest('.hero') || document.body;

    // ----------------------------------------------------------------------
    // 1. WEBGL CONTEXT & HALF-FLOAT CAPABILITY DETECTION
    // ----------------------------------------------------------------------
    const ctxOpts = { alpha: false, depth: false, stencil: false, antialias: false, preserveDrawingBuffer: false };
    let gl = canvas.getContext('webgl2', ctxOpts);
    const isWebGL2 = !!gl;
    if (!gl) {
        gl = canvas.getContext('webgl', ctxOpts) || canvas.getContext('experimental-webgl', ctxOpts);
    }
    if (!gl) return;

    let halfFloatType;
    let linearSupport;
    let rgbaFormat;
    let rgFormat;
    let rFormat;

    if (isWebGL2) {
        gl.getExtension('EXT_color_buffer_float');
        linearSupport = !!gl.getExtension('OES_texture_float_linear');
        halfFloatType = gl.HALF_FLOAT;
        rgbaFormat = { internal: gl.RGBA16F, format: gl.RGBA };
        rgFormat = { internal: gl.RG16F, format: gl.RG };
        rFormat = { internal: gl.R16F, format: gl.RED };
    } else {
        const halfExt = gl.getExtension('OES_texture_half_float');
        linearSupport = !!gl.getExtension('OES_texture_half_float_linear');
        if (!halfExt) return;
        halfFloatType = halfExt.HALF_FLOAT_OES;
        rgbaFormat = { internal: gl.RGBA, format: gl.RGBA };
        rgFormat = { internal: gl.RGBA, format: gl.RGBA };
        rFormat = { internal: gl.RGBA, format: gl.RGBA };
    }

    const filterMode = linearSupport ? gl.LINEAR : gl.NEAREST;

    // ----------------------------------------------------------------------
    // 2. SHADER COMPILATION HELPERS
    // ----------------------------------------------------------------------
    function compileShader(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.warn('Fluid shader error:', gl.getShaderInfoLog(shader));
            return null;
        }
        return shader;
    }

    function createProgram(vsSrc, fsSrc) {
        const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
        const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
        if (!vs || !fs) return null;
        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            console.warn('Fluid link error:', gl.getProgramInfoLog(prog));
            return null;
        }
        const uniforms = {};
        const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
        for (let i = 0; i < count; i++) {
            const info = gl.getActiveUniform(prog, i);
            uniforms[info.name] = gl.getUniformLocation(prog, info.name);
        }
        return { program: prog, uniforms };
    }

    const baseVertexShader = `
        precision highp float;
        attribute vec2 aPosition;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform vec2 uTexelSize;

        void main() {
            vUv = aPosition * 0.5 + 0.5;
            vL = vUv - vec2(uTexelSize.x, 0.0);
            vR = vUv + vec2(uTexelSize.x, 0.0);
            vT = vUv + vec2(0.0, uTexelSize.y);
            vB = vUv - vec2(0.0, uTexelSize.y);
            gl_Position = vec4(aPosition, 0.0, 1.0);
        }
    `;

    const splatFragmentShader = `
        precision highp float;
        varying vec2 vUv;
        uniform sampler2D uTarget;
        uniform float uAspect;
        uniform vec2 uPoint;
        uniform vec3 uColor;
        uniform float uRadius;

        void main() {
            vec2 delta = vUv - uPoint;
            delta.x *= uAspect;
            float falloff = exp(-dot(delta, delta) / uRadius);
            vec3 base = texture2D(uTarget, vUv).rgb;
            gl_FragColor = vec4(base + falloff * uColor, 1.0);
        }
    `;

    const curlFragmentShader = `
        precision mediump float;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uVelocity;

        void main() {
            float L = texture2D(uVelocity, vL).y;
            float R = texture2D(uVelocity, vR).y;
            float T = texture2D(uVelocity, vT).x;
            float B = texture2D(uVelocity, vB).x;
            float vort = 0.5 * (R - L - T + B);
            gl_FragColor = vec4(vort, 0.0, 0.0, 1.0);
        }
    `;

    const vorticityFragmentShader = `
        precision highp float;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uVelocity;
        uniform sampler2D uCurl;
        uniform float uStrength;
        uniform float uDt;

        void main() {
            float L = texture2D(uCurl, vL).x;
            float R = texture2D(uCurl, vR).x;
            float T = texture2D(uCurl, vT).x;
            float B = texture2D(uCurl, vB).x;
            float C = texture2D(uCurl, vUv).x;

            vec2 grad = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
            grad /= (length(grad) + 0.0001);
            grad *= uStrength * C;
            grad.y *= -1.0;

            vec2 vel = texture2D(uVelocity, vUv).xy;
            vel += grad * uDt;
            vel = clamp(vel, vec2(-1000.0), vec2(1000.0));
            gl_FragColor = vec4(vel, 0.0, 1.0);
        }
    `;

    const divergenceFragmentShader = `
        precision mediump float;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uVelocity;

        void main() {
            float L = texture2D(uVelocity, vL).x;
            float R = texture2D(uVelocity, vR).x;
            float T = texture2D(uVelocity, vT).y;
            float B = texture2D(uVelocity, vB).y;
            vec2 C = texture2D(uVelocity, vUv).xy;
            if (vL.x < 0.0) L = -C.x;
            if (vR.x > 1.0) R = -C.x;
            if (vT.y > 1.0) T = -C.y;
            if (vB.y < 0.0) B = -C.y;
            float div = 0.5 * (R - L + T - B);
            gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
        }
    `;

    const clearFragmentShader = `
        precision mediump float;
        varying vec2 vUv;
        uniform sampler2D uTexture;
        uniform float uValue;

        void main() {
            gl_FragColor = uValue * texture2D(uTexture, vUv);
        }
    `;

    const pressureFragmentShader = `
        precision mediump float;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uPressure;
        uniform sampler2D uDivergence;

        void main() {
            float L = texture2D(uPressure, vL).x;
            float R = texture2D(uPressure, vR).x;
            float T = texture2D(uPressure, vT).x;
            float B = texture2D(uPressure, vB).x;
            float div = texture2D(uDivergence, vUv).x;
            float p = (L + R + B + T - div) * 0.25;
            gl_FragColor = vec4(p, 0.0, 0.0, 1.0);
        }
    `;

    const gradientSubtractFragmentShader = `
        precision mediump float;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uPressure;
        uniform sampler2D uVelocity;

        void main() {
            float L = texture2D(uPressure, vL).x;
            float R = texture2D(uPressure, vR).x;
            float T = texture2D(uPressure, vT).x;
            float B = texture2D(uPressure, vB).x;
            vec2 vel = texture2D(uVelocity, vUv).xy;
            vel -= vec2(R - L, T - B);
            gl_FragColor = vec4(vel, 0.0, 1.0);
        }
    `;

    const advectFragmentShader = `
        precision highp float;
        varying vec2 vUv;
        uniform sampler2D uVelocity;
        uniform sampler2D uSource;
        uniform vec2 uTexelSize;
        uniform float uDt;
        uniform float uDissipation;

        void main() {
            vec2 coord = vUv - uDt * texture2D(uVelocity, vUv).xy * uTexelSize;
            vec4 result = texture2D(uSource, coord);
            float decay = 1.0 + uDissipation * uDt;
            gl_FragColor = result / decay;
        }
    `;

    const displayFragmentShader = `
        precision highp float;
        varying vec2 vUv;
        uniform sampler2D uDye;
        uniform vec2 uTexelSize;

        void main() {
            vec3 c = texture2D(uDye, vUv).rgb;
            // Subtle silk sheen shading from dye luminance gradient
            vec3 cL = texture2D(uDye, vUv - vec2(uTexelSize.x, 0.0)).rgb;
            vec3 cR = texture2D(uDye, vUv + vec2(uTexelSize.x, 0.0)).rgb;
            vec3 cT = texture2D(uDye, vUv + vec2(0.0, uTexelSize.y)).rgb;
            vec3 cB = texture2D(uDye, vUv - vec2(0.0, uTexelSize.y)).rgb;

            float dx = length(cR) - length(cL);
            float dy = length(cT) - length(cB);
            vec3 normal = normalize(vec3(dx * 2.2, dy * 2.2, 0.18));
            vec3 lightDir = normalize(vec3(-0.35, 0.55, 0.85));
            float spec = pow(max(dot(normal, lightDir), 0.0), 10.0) * 0.22;

            // Filmic soft tone-mapping over warm obsidian base (#0D0D0C)
            vec3 baseBg = vec3(0.051, 0.051, 0.047);
            vec3 ink = c + vec3(spec) * smoothstep(0.02, 0.3, length(c));
            ink = ink / (vec3(1.0) + ink * 0.55);

            // Subtle vignette
            vec2 centered = vUv - 0.5;
            float vig = 1.0 - dot(centered, centered) * 0.45;
            vec3 finalColor = mix(baseBg, baseBg + ink, clamp(vig, 0.55, 1.0));
            gl_FragColor = vec4(finalColor, 1.0);
        }
    `;

    const programs = {
        splat: createProgram(baseVertexShader, splatFragmentShader),
        curl: createProgram(baseVertexShader, curlFragmentShader),
        vorticity: createProgram(baseVertexShader, vorticityFragmentShader),
        divergence: createProgram(baseVertexShader, divergenceFragmentShader),
        clear: createProgram(baseVertexShader, clearFragmentShader),
        pressure: createProgram(baseVertexShader, pressureFragmentShader),
        gradSub: createProgram(baseVertexShader, gradientSubtractFragmentShader),
        advect: createProgram(baseVertexShader, advectFragmentShader),
        display: createProgram(baseVertexShader, displayFragmentShader)
    };

    if (Object.values(programs).some((p) => !p)) return;

    // ----------------------------------------------------------------------
    // 3. FULLSCREEN QUAD & FBO ALLOCATION
    // ----------------------------------------------------------------------
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    function blit(targetFbo) {
        if (!targetFbo) {
            gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        } else {
            gl.viewport(0, 0, targetFbo.width, targetFbo.height);
            gl.bindFramebuffer(gl.FRAMEBUFFER, targetFbo.fbo);
        }
        gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    }

    function createFBO(w, h, fmt, filter) {
        gl.activeTexture(gl.TEXTURE0);
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, fmt.internal, w, h, 0, fmt.format, halfFloatType, null);

        const fbo = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        gl.viewport(0, 0, w, h);
        gl.clear(gl.COLOR_BUFFER_BIT);

        return {
            texture: tex,
            fbo,
            width: w,
            height: h,
            texelSizeX: 1 / w,
            texelSizeY: 1 / h,
            attach(unit) {
                gl.activeTexture(gl.TEXTURE0 + unit);
                gl.bindTexture(gl.TEXTURE_2D, tex);
                return unit;
            }
        };
    }

    function createDoubleFBO(w, h, fmt, filter) {
        let a = createFBO(w, h, fmt, filter);
        let b = createFBO(w, h, fmt, filter);
        return {
            width: w,
            height: h,
            texelSizeX: a.texelSizeX,
            texelSizeY: a.texelSizeY,
            get read() { return a; },
            get write() { return b; },
            swap() { const tmp = a; a = b; b = tmp; }
        };
    }

    let simW = 128, simH = 128, dyeW = 768, dyeH = 512;
    let velocity, dye, curlFbo, divergenceFbo, pressure;

    function computeResolution(base) {
        const aspect = Math.max(0.5, Math.min(2.4, canvas.width / Math.max(1, canvas.height)));
        return aspect >= 1
            ? { w: Math.round(base * aspect), h: base }
            : { w: base, h: Math.round(base / aspect) };
    }

    function isMobileDevice() {
        return window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 780;
    }

    function initFBOs() {
        const mobile = isMobileDevice();
        const sim = computeResolution(mobile ? 96 : 144);
        const dyeRes = computeResolution(mobile ? 384 : 640);
        simW = sim.w; simH = sim.h;
        dyeW = dyeRes.w; dyeH = dyeRes.h;
        velocity = createDoubleFBO(simW, simH, rgFormat, filterMode);
        dye = createDoubleFBO(dyeW, dyeH, rgbaFormat, filterMode);
        curlFbo = createFBO(simW, simH, rFormat, gl.NEAREST);
        divergenceFbo = createFBO(simW, simH, rFormat, gl.NEAREST);
        pressure = createDoubleFBO(simW, simH, rFormat, gl.NEAREST);
    }

    function resize() {
        const maxDpr = isMobileDevice() ? 1.25 : 1.75;
        const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
        const rect = hero.getBoundingClientRect();
        const w = Math.max(2, Math.floor(rect.width * dpr));
        const h = Math.max(2, Math.floor(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
            initFBOs();
        }
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // ----------------------------------------------------------------------
    // 4. CURATED EDITORIAL INK PALETTE (OBSIDIAN · IVORY · CHAMPAGNE · VERMILION)
    // ----------------------------------------------------------------------
    const INK_PALETTE = [
        [0.86, 0.30, 0.19], // Signature Vermilion (#E05A3E toned)
        [0.72, 0.65, 0.56], // Warm Champagne Stone
        [0.82, 0.78, 0.72], // Archival Ivory Mist
        [0.58, 0.34, 0.24], // Burnt Terracotta
        [0.64, 0.68, 0.58]  // Subtle Sage Echo (matching Shenfer)
    ];
    let colorCursor = 0;

    function nextEditorialColor(intensity) {
        const c = INK_PALETTE[colorCursor % INK_PALETTE.length];
        colorCursor++;
        return [c[0] * intensity, c[1] * intensity, c[2] * intensity];
    }

    function splat(x, y, dx, dy, color, radius) {
        const p = programs.splat;
        gl.useProgram(p.program);
        gl.uniform1i(p.uniforms.uTarget, velocity.read.attach(0));
        gl.uniform1f(p.uniforms.uAspect, canvas.width / Math.max(1, canvas.height));
        gl.uniform2f(p.uniforms.uPoint, x, y);
        gl.uniform3f(p.uniforms.uColor, dx, dy, 0.0);
        gl.uniform1f(p.uniforms.uRadius, radius);
        blit(velocity.write);
        velocity.swap();

        gl.uniform1i(p.uniforms.uTarget, dye.read.attach(0));
        gl.uniform3f(p.uniforms.uColor, color[0], color[1], color[2]);
        gl.uniform1f(p.uniforms.uRadius, radius * 1.15);
        blit(dye.write);
        dye.swap();
    }

    function radialBurst(nx, ny) {
        const rays = 8;
        const col = nextEditorialColor(0.32);
        for (let i = 0; i < rays; i++) {
            const ang = (i / rays) * Math.PI * 2 + Math.random() * 0.25;
            const spd = 280 + Math.random() * 140;
            splat(nx, ny, Math.cos(ang) * spd, Math.sin(ang) * spd, col, 0.0042);
        }
    }

    // ----------------------------------------------------------------------
    // 5. SIMULATION STEP
    // ----------------------------------------------------------------------
    function stepSimulation(dt) {
        // 1. Curl
        gl.useProgram(programs.curl.program);
        gl.uniform2f(programs.curl.uniforms.uTexelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(programs.curl.uniforms.uVelocity, velocity.read.attach(0));
        blit(curlFbo);

        // 2. Vorticity Confinement
        gl.useProgram(programs.vorticity.program);
        gl.uniform2f(programs.vorticity.uniforms.uTexelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(programs.vorticity.uniforms.uVelocity, velocity.read.attach(0));
        gl.uniform1i(programs.vorticity.uniforms.uCurl, curlFbo.attach(1));
        gl.uniform1f(programs.vorticity.uniforms.uStrength, 26.0);
        gl.uniform1f(programs.vorticity.uniforms.uDt, dt);
        blit(velocity.write);
        velocity.swap();

        // 3. Divergence
        gl.useProgram(programs.divergence.program);
        gl.uniform2f(programs.divergence.uniforms.uTexelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(programs.divergence.uniforms.uVelocity, velocity.read.attach(0));
        blit(divergenceFbo);

        // 4. Clear Pressure
        gl.useProgram(programs.clear.program);
        gl.uniform1i(programs.clear.uniforms.uTexture, pressure.read.attach(0));
        gl.uniform1f(programs.clear.uniforms.uValue, 0.82);
        blit(pressure.write);
        pressure.swap();

        // 5. Jacobi Pressure Solver
        gl.useProgram(programs.pressure.program);
        gl.uniform2f(programs.pressure.uniforms.uTexelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(programs.pressure.uniforms.uDivergence, divergenceFbo.attach(0));
        for (let i = 0; i < 16; i++) {
            gl.uniform1i(programs.pressure.uniforms.uPressure, pressure.read.attach(1));
            blit(pressure.write);
            pressure.swap();
        }

        // 6. Gradient Subtract
        gl.useProgram(programs.gradSub.program);
        gl.uniform2f(programs.gradSub.uniforms.uTexelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(programs.gradSub.uniforms.uPressure, pressure.read.attach(0));
        gl.uniform1i(programs.gradSub.uniforms.uVelocity, velocity.read.attach(1));
        blit(velocity.write);
        velocity.swap();

        // 7. Advect Velocity
        gl.useProgram(programs.advect.program);
        gl.uniform2f(programs.advect.uniforms.uTexelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(programs.advect.uniforms.uVelocity, velocity.read.attach(0));
        gl.uniform1i(programs.advect.uniforms.uSource, velocity.read.attach(0));
        gl.uniform1f(programs.advect.uniforms.uDt, dt);
        gl.uniform1f(programs.advect.uniforms.uDissipation, 0.42);
        blit(velocity.write);
        velocity.swap();

        // 8. Advect Dye
        gl.uniform2f(programs.advect.uniforms.uTexelSize, velocity.texelSizeX, velocity.texelSizeY);
        gl.uniform1i(programs.advect.uniforms.uVelocity, velocity.read.attach(0));
        gl.uniform1i(programs.advect.uniforms.uSource, dye.read.attach(1));
        gl.uniform1f(programs.advect.uniforms.uDt, dt);
        gl.uniform1f(programs.advect.uniforms.uDissipation, 0.62);
        blit(dye.write);
        dye.swap();
    }

    function renderDisplay() {
        gl.useProgram(programs.display.program);
        gl.uniform2f(programs.display.uniforms.uTexelSize, dye.texelSizeX, dye.texelSizeY);
        gl.uniform1i(programs.display.uniforms.uDye, dye.read.attach(0));
        blit(null);
    }

    // ----------------------------------------------------------------------
    // 6. POINTER INTERACTION & GRACEFUL INITIAL INK CHOREOGRAPHY
    // ----------------------------------------------------------------------
    const pointer = { x: 0.5, y: 0.5, active: false, color: INK_PALETTE[0], lastMove: 0 };

    function updatePointer(clientX, clientY) {
        const rect = hero.getBoundingClientRect();
        const nx = (clientX - rect.left) / Math.max(1, rect.width);
        const ny = 1.0 - (clientY - rect.top) / Math.max(1, rect.height);
        if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;

        if (!pointer.active) {
            pointer.x = nx;
            pointer.y = ny;
            pointer.active = true;
            pointer.color = nextEditorialColor(0.28);
            return;
        }

        const dx = (nx - pointer.x) * 2600;
        const dy = (ny - pointer.y) * 2600;
        const speed = Math.hypot(dx, dy);

        if (speed > 4) {
            const clampedDx = Math.max(-950, Math.min(950, dx));
            const clampedDy = Math.max(-950, Math.min(950, dy));
            if (performance.now() - pointer.lastMove > 420) {
                pointer.color = nextEditorialColor(0.26);
            }
            splat(nx, ny, clampedDx, clampedDy, pointer.color, 0.0026);
            pointer.lastMove = performance.now();
        }
        pointer.x = nx;
        pointer.y = ny;
    }

    let running = false;
    let rafId = 0;
    let seeded = false;

    hero.addEventListener('mousemove', (e) => {
        if (!running) return;
        updatePointer(e.clientX, e.clientY);
    });
    hero.addEventListener('mouseleave', () => { pointer.active = false; });
    hero.addEventListener('click', (e) => {
        if (!running || e.target.closest('a, button')) return;
        const rect = hero.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
        const ny = 1.0 - (e.clientY - rect.top) / Math.max(1, rect.height);
        radialBurst(nx, ny);
    });

    // Multi-touch tracking (PavelDoGreat mobile pattern)
    const activeTouches = new Map();

    hero.addEventListener('touchstart', (e) => {
        if (!running || !e.targetTouches.length) return;
        const rect = hero.getBoundingClientRect();
        for (const touch of e.changedTouches) {
            const nx = (touch.clientX - rect.left) / Math.max(1, rect.width);
            const ny = 1.0 - (touch.clientY - rect.top) / Math.max(1, rect.height);
            activeTouches.set(touch.identifier, {
                x: nx,
                y: ny,
                color: nextEditorialColor(0.28),
                moved: false
            });
        }
    }, { passive: true });

    hero.addEventListener('touchmove', (e) => {
        if (!running || !e.targetTouches.length) return;
        const rect = hero.getBoundingClientRect();
        for (const touch of e.targetTouches) {
            const prev = activeTouches.get(touch.identifier);
            const nx = (touch.clientX - rect.left) / Math.max(1, rect.width);
            const ny = 1.0 - (touch.clientY - rect.top) / Math.max(1, rect.height);
            if (!prev) continue;
            const dx = Math.max(-880, Math.min(880, (nx - prev.x) * 2400));
            const dy = Math.max(-880, Math.min(880, (ny - prev.y) * 2400));
            if (Math.hypot(dx, dy) > 4) {
                prev.moved = true;
                splat(nx, ny, dx, dy, prev.color, 0.0032);
                pointer.lastMove = performance.now();
            }
            prev.x = nx;
            prev.y = ny;
        }
    }, { passive: true });

    hero.addEventListener('touchend', (e) => {
        if (!running) return;
        for (const touch of e.changedTouches) {
            const prev = activeTouches.get(touch.identifier);
            if (prev && !prev.moved && !e.target.closest('a, button')) {
                radialBurst(prev.x, prev.y);
            }
            activeTouches.delete(touch.identifier);
        }
    }, { passive: true });

    hero.addEventListener('touchcancel', () => {
        activeTouches.clear();
    }, { passive: true });

    // Opening ink ribbon strokes so hero is immediately mesmerizing
    function seedOpeningInk() {
        const strokes = [
            { x: 0.24, y: 0.62, dx: 480, dy: -160, c: [0.46, 0.16, 0.10] },
            { x: 0.74, y: 0.54, dx: -520, dy: 140, c: [0.42, 0.39, 0.34] },
            { x: 0.52, y: 0.34, dx: 360, dy: 280, c: [0.36, 0.34, 0.30] },
            { x: 0.64, y: 0.72, dx: -340, dy: -260, c: [0.52, 0.20, 0.12] }
        ];
        strokes.forEach((s, idx) => {
            setTimeout(() => {
                if (running) splat(s.x, s.y, s.dx, s.dy, s.c, 0.0055);
            }, 140 + idx * 140);
        });
    }

    // Pause GPU work when scrolled past hero
    let isVisible = true;
    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
        }, { threshold: 0.01 }).observe(hero);
    }

    let lastTime = performance.now();
    let ambientTimer = 0;

    function loop(now) {
        if (!running) return;
        rafId = requestAnimationFrame(loop);
        if (!isVisible) {
            lastTime = now;
            return;
        }
        const dt = Math.min((now - lastTime) / 1000, 0.018);
        lastTime = now;

        // Gentle organic idle drift if visitor hasn't moved mouse recently
        ambientTimer += dt;
        if (ambientTimer > 3.6 && now - pointer.lastMove > 2800) {
            ambientTimer = 0;
            const ax = 0.25 + Math.random() * 0.55;
            const ay = 0.28 + Math.random() * 0.48;
            const ang = Math.random() * Math.PI * 2;
            splat(ax, ay, Math.cos(ang) * 340, Math.sin(ang) * 340, nextEditorialColor(0.24), 0.0046);
        }

        stepSimulation(dt);
        renderDisplay();
    }

    window.HeroFluid = {
        start() {
            if (running) return;
            running = true;
            resize();
            canvas.style.opacity = '1';
            if (!seeded) {
                seeded = true;
                seedOpeningInk();
            }
            lastTime = performance.now();
            rafId = requestAnimationFrame(loop);
        },
        stop() {
            running = false;
            pointer.active = false;
            cancelAnimationFrame(rafId);
            canvas.style.opacity = '0';
        }
    };

    window.HeroFluid.start();
})();
