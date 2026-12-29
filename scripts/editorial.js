/* ==========================================================================
   HOU ZIAO · SELF-CONTAINED 60FPS EDITORIAL ENGINE
   Zero CDN dependencies: Native Sticky Horizontal Gallery, Clip-Path Reveals,
   Hero Counter-Parallax, Loom Weave Canvas, 16-Cert Archive & Lightbox.
   ========================================================================== */

(function () {
    'use strict';

    // ======================================================================
    // 1. ULTRA-BRIEF DATA (16 CERTIFICATES, EXPERIENCES, CONTACTS)
    // ======================================================================
    const CERTIFICATES = [
        { name: 'AI 人工智能训练师 · 高级', issuer: 'AI 专业认证', category: 'trainer', date: '2026.06', image: 'ai证书/高级证书.jpg', desc: '人工智能训练师高级专业认证。' },
        { name: 'AI 人工智能训练师 · 初级', issuer: 'AI 专业认证', category: 'trainer', date: '2025.12', image: 'ai证书/初级证书.jpg', desc: '图像分类与目标检测标注认证。' },
        { name: 'Prompt 工程师认证', issuer: 'AI 专业认证', category: 'engineer', date: '2026.09', image: 'ai证书/Prompt工程师认证.png', desc: '结构化提示工程专项认证。' },
        { name: 'RAG 工程师认证', issuer: 'AI 专业认证', category: 'engineer', date: '2026.09', image: 'ai证书/RAG工程师认证.png', desc: '检索增强与知识库构建认证。' },
        { name: '微调工程师认证', issuer: 'AI 专业认证', category: 'engineer', date: '2026.09', image: 'ai证书/微调工程师认证.png', desc: '大模型指令微调专项认证。' },
        { name: '智能体工程师认证', issuer: 'AI 专业认证', category: 'engineer', date: '2026.09', image: 'ai证书/智能体工程师认证.png', desc: 'Agent 工具编排专项认证。' },
        { name: 'Clouder：RAG 应用构建及优化', issuer: '阿里云 Clouder', category: 'clouder', date: '2026.09', image: 'ai证书/大模型Clouder认证：RAG应用构建及优化.png', desc: 'RAG 搭建与召回优化。' },
        { name: 'Clouder：Spring AI 应用开发', issuer: '阿里云 Clouder', category: 'clouder', date: '2026.09', image: 'ai证书/大模型Clouder认证：Spring AI 应用开发（入门）.png', desc: 'Spring AI 服务端应用入门。' },
        { name: 'Clouder：百炼智能体构建', issuer: '阿里云 Clouder', category: 'clouder', date: '2026.08', image: 'ai证书/大模型Clouder认证：基于百炼平台构建智能体应用.png', desc: '百炼平台智能体构建实践。' },
        { name: 'Clouder：通义灵码 AI 编码', issuer: '阿里云 Clouder', category: 'clouder', date: '2026.08', image: 'ai证书/大模型Clouder认证：基于通义灵码实现高效 AI 编码实践.png', desc: 'AI 辅助高效编程实践。' },
        { name: 'Clouder：PAI ArtLab AIGC 设计', issuer: '阿里云 Clouder', category: 'clouder', date: '2026.08', image: 'ai证书/大模型Clouder认证：基于PAI ArtLab的AIGC设计.png', desc: 'AIGC 视觉生成工作流。' },
        { name: 'Clouder：大模型内容生产', issuer: '阿里云 Clouder', category: 'clouder', date: '2026.09', image: 'ai证书/大模型Clouder认证：利用大模型提升内容生产能力.png', desc: '大模型多模态内容协同。' },
        { name: 'Clouder：VISION 人工智能设计', issuer: '阿里云 Clouder', category: 'foundation', date: '2026.09', image: 'ai证书/人工智能Clouder认证：VISION人工智能设计.png', desc: '视觉 AI 设计进阶认证。' },
        { name: 'Clouder：VISION 设计（入门）', issuer: '阿里云 Clouder', category: 'foundation', date: '2026.08', image: 'ai证书/人工智能Clouder认证：VISION人工智能设计（入门）.png', desc: '视觉 AI 基础实操认证。' },
        { name: 'AI4S Cup · Python 基础认证', issuer: 'AI4S Cup', category: 'foundation', date: '2026.09', image: 'ai证书/AI4S Cup - Python基础能力认证.png', desc: 'Python 编程基础考核。' },
        { name: '华为人工智能初识微认证', issuer: '华为云', category: 'foundation', date: '2026.09', image: 'ai证书/华为人工智能初识微认证.png', desc: '人工智能与机器学习微认证。' }
    ];

    const SHENFER_SCREENS = [
        { title: 'Shenfer · 记账概览', module: '手机端 · 记账', desc: '周期结余、分类占比与每日支出可视化。', image: 'assets/shenfer/billing-overview.png' },
        { title: 'Shenfer · AI 快捷记账', module: '手机端 · AI 边界', desc: '自然语言识别记账，保留人工核对与修改边界。', image: 'assets/shenfer/billing-ai-quick.png' },
        { title: 'Shenfer · 健康概览', module: '手机端 · 健康', desc: '睡眠、步数与心率整合，仅展示趋势、不作医学判断。', image: 'assets/shenfer/health-overview.png' },
        { title: 'Shenfer · AI 健康查询', module: '手机端 · AI 边界', desc: '自然语言回顾健康趋势，清晰标注数据来源与边界。', image: 'assets/shenfer/health-ai-query.png' },
        { title: 'Shenfer · 手表伙伴待机', module: '手表端 · 实拍', desc: 'Apple Watch 端伙伴形象与实时时间待机界面实拍。', image: 'assets/shenfer/watch-companion.jpg' },
        { title: 'Shenfer · 手表腕上记账', module: '手表端 · 实拍', desc: 'Apple Watch 端近七天支出柱状图与语音快捷记账实拍。', image: 'assets/shenfer/watch-billing.jpg' }
    ];

    const CONTACTS = [
        { label: '电话', value: '15034513561', copy: '15034513561', href: 'tel:15034513561' },
        { label: '邮箱', value: 'zhendebuzh_2026@qq.com', copy: 'zhendebuzh_2026@qq.com', href: 'mailto:zhendebuzh_2026@qq.com' }
    ];

    // ======================================================================
    // 2. PURE DARKROOM LOCK (ZERO FLASH)
    // ======================================================================
    document.documentElement.setAttribute('data-theme', 'dark');

    // ======================================================================
    // 3. TOAST
    // ======================================================================
    let toastTimer = null;
    function showToast(msg) {
        const el = document.getElementById('toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2000);
    }

    // ======================================================================
    // 4. PRELOADER -> STAGGERED COVER REVEAL (100% NATIVE)
    // ======================================================================
    function runPreloader() {
        const preloader = document.getElementById('preloader');
        const countEl = document.getElementById('preloaderCount');
        if (!preloader) {
            document.body.classList.add('is-ready');
            return;
        }

        const start = performance.now();
        const duration = 560;
        let finished = false;

        function finish() {
            if (finished) return;
            finished = true;
            preloader.classList.add('is-done');
            requestAnimationFrame(() => {
                setTimeout(() => document.body.classList.add('is-ready'), 80);
            });
        }

        function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            if (countEl) countEl.textContent = String(Math.round(eased * 100)).padStart(2, '0') + '%';
            if (p < 1) {
                requestAnimationFrame(tick);
            } else {
                setTimeout(finish, 90);
            }
        }
        requestAnimationFrame(tick);
        setTimeout(finish, 1400);
    }

    // ======================================================================
    // 5. SCROLL REVEALS + STICKY HORIZONTAL GALLERY + PARALLAX + MASTHEAD
    // ======================================================================
    function initScrollReveals() {
        const targets = [...document.querySelectorAll('.reveal-up, .reveal-clip, .focus-reveal')];
        if (!('IntersectionObserver' in window)) {
            targets.forEach((el) => el.classList.add('is-inview'));
            return;
        }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-inview');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

        targets.forEach((el) => io.observe(el));
    }

    // Lenis-style inertial wheel state (shared with scrollToTarget so anchors never fight)
    const smoothScroll = {
        active: false,
        target: 0,
        current: 0
    };

    function initInertialWheel() {
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!finePointer || reduced) return;

        window.addEventListener('wheel', (e) => {
            if (e.ctrlKey || document.getElementById('lightbox')?.classList.contains('is-open')) return;
            if (document.getElementById('mobileDrawer')?.classList.contains('is-open')) return;
            e.preventDefault();

            const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
            if (!smoothScroll.active) {
                smoothScroll.current = window.scrollY;
                smoothScroll.target = window.scrollY;
                smoothScroll.active = true;
            }
            const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
            smoothScroll.target = Math.max(0, Math.min(maxY, smoothScroll.target + delta * 0.92));
        }, { passive: false });

        // Yield immediately on scrollbar drag, touch, or keyboard navigation
        ['mousedown', 'touchstart', 'keydown'].forEach((evt) => {
            window.addEventListener(evt, () => { smoothScroll.active = false; }, { passive: true });
        });
    }

    function initNativeScrollEngine() {
        const masthead = document.getElementById('masthead');
        const mastheadChapter = document.getElementById('mastheadChapter');
        const mobileDockChapter = document.getElementById('mobileDockChapter');
        const mobileDockTitle = document.getElementById('mobileDockTitle');
        const mobileChapterLinks = [...document.querySelectorAll('[data-chapter-link]')];
        const chapterNames = {
            hero: '封面',
            shenfer: 'Shenfer',
            national: '国赛履历',
            robot: '团队小车',
            games: '独立游戏',
            archive: 'AI 证书',
            contact: '联系'
        };
        const heroEl = document.getElementById('hero');
        const heroInner = heroEl?.querySelector('.hero-inner');
        const railBar = document.getElementById('scrollRailBar');
        const navLinks = [...document.querySelectorAll('.nav-link')];
        const chapters = [...document.querySelectorAll('[data-chapter]')];

        // Sticky Horizontal Gallery elements
        const hWrap = document.getElementById('hGalleryWrap');
        const hStage = document.getElementById('hGalleryStage');
        const hTrack = document.getElementById('hGalleryTrack');
        const hFill = document.getElementById('hProgressFill');
        const hCounter = document.getElementById('hSlideCounter');
        const totalSlides = hTrack ? hTrack.querySelectorAll('.h-slide').length : 2;

        // Parallax elements
        const secondary = document.getElementById('collageSecondary');
        const collage = document.querySelector('.robot-collage');
        const innerImgs = [...document.querySelectorAll('.parallax-inner')];

        let currentHX = 0;
        let currentSecY = 0;
        let lastScrollY = window.scrollY;
        let smoothVel = 0;

        function tick() {
            // 0. Lenis-inspired damped inertial wheel glide
            if (smoothScroll.active) {
                const diff = smoothScroll.target - smoothScroll.current;
                if (Math.abs(diff) < 0.35) {
                    smoothScroll.current = smoothScroll.target;
                    smoothScroll.active = false;
                } else {
                    smoothScroll.current += diff * 0.11;
                }
                window.scrollTo(0, smoothScroll.current);
            }

            const scrollY = window.scrollY;
            const rawVel = scrollY - lastScrollY;
            lastScrollY = scrollY;
            smoothVel += (rawVel - smoothVel) * 0.14;

            const vh = window.innerHeight;
            const maxScroll = document.documentElement.scrollHeight - vh;

            // 1. Top progress rail, masthead over fluid hero, and StickySections hero depth exit
            if (masthead && heroEl) {
                const heroRect = heroEl.getBoundingClientRect();
                const overHero = heroRect.bottom > 68;
                masthead.classList.toggle('masthead--over-hero', overHero);

                if (heroInner) {
                    const exitP = Math.min(1, Math.max(0, -heroRect.top / Math.max(1, heroRect.height)));
                    const shiftY = exitP * 56;
                    const scale = 1 - exitP * 0.035;
                    const op = Math.max(0.15, 1 - exitP * 0.85);
                    heroInner.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
                    heroInner.style.opacity = op.toFixed(3);
                }
            }
            if (railBar) {
                const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
                railBar.style.transform = `scaleX(${progress.toFixed(4)})`;
            }

            // 2. Active chapter nav spy + Masthead Leica chapter counter
            const probe = vh * 0.36;
            let activeEl = chapters[0];
            for (const sec of chapters) {
                if (sec.getBoundingClientRect().top <= probe) activeEl = sec;
            }
            if (activeEl) {
                const id = activeEl.id;
                navLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.section === id));
                mobileChapterLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.chapterLink === id));
                if (activeEl.dataset.chapter) {
                    const text = `${activeEl.dataset.chapter} / 06`;
                    if (mastheadChapter) mastheadChapter.textContent = text;
                    if (mobileDockChapter) mobileDockChapter.textContent = text;
                }
                if (mobileDockTitle && chapterNames[id]) {
                    mobileDockTitle.textContent = chapterNames[id];
                }
            }

            // 3. Native Sticky Horizontal Gallery with Subtle Velocity Skew (Desktop > 860px)
            if (hWrap && hStage && hTrack) {
                if (window.innerWidth > 860) {
                    const rect = hWrap.getBoundingClientRect();
                    const scrollable = Math.max(1, hWrap.offsetHeight - vh);
                    const rawP = Math.min(1, Math.max(0, -rect.top / scrollable));
                    const maxShift = Math.max(0, hTrack.scrollWidth - hStage.clientWidth);
                    const targetX = -rawP * maxShift;

                    currentHX += (targetX - currentHX) * 0.14;
                    const skew = Math.max(-2.2, Math.min(2.2, -smoothVel * 0.035));
                    hTrack.style.transform = `translate3d(${currentHX.toFixed(2)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;

                    if (hFill) hFill.style.transform = `scaleX(${rawP.toFixed(4)})`;
                    if (hCounter) {
                        const idx = Math.min(totalSlides, Math.floor(rawP * totalSlides * 0.999) + 1);
                        hCounter.textContent = `${String(idx).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`;
                    }
                } else {
                    currentHX = 0;
                    hTrack.style.transform = '';
                }
            }

            // 4. Dual-speed Overlapping Collage Parallax
            if (secondary && collage && window.innerWidth > 680) {
                const cRect = collage.getBoundingClientRect();
                const ratio = (vh - cRect.top) / (vh + cRect.height);
                const clamped = Math.min(1, Math.max(0, ratio));
                const targetY = (0.5 - clamped) * 96;
                currentSecY += (targetY - currentSecY) * 0.12;
                secondary.style.transform = `translate3d(0, ${currentSecY.toFixed(2)}px, 0)`;
            }

            // 5. Subtle Inner Image Parallax
            innerImgs.forEach((img) => {
                const frame = img.closest('.plate-frame');
                if (!frame) return;
                const r = frame.getBoundingClientRect();
                if (r.bottom < 0 || r.top > vh) return;
                const ratio = (vh - r.top) / (vh + r.height);
                const offset = (ratio - 0.5) * 10;
                img.style.transform = `scale(1.09) translate3d(0, ${offset.toFixed(2)}%, 0)`;
            });

            requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    // ======================================================================
    // 6. MAGIC UI SPOTLIGHT BORDERS + MUSEUM 3D TILT (DARKROOM TACTILE FX)
    // ======================================================================
    function initSpotlightAndTilt() {
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (!finePointer) return;

        // Delegated cursor-tracking spotlight borders (covers static + dynamic cert cards)
        let activeSpot = null;
        document.addEventListener('pointermove', (e) => {
            const card = e.target.closest('[data-spotlight]');
            if (activeSpot && activeSpot !== card) {
                activeSpot.style.setProperty('--spot-o', '0');
            }
            activeSpot = card;
            if (!card) return;
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
            card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
            card.style.setProperty('--spot-o', '1');
        }, { passive: true });

        document.addEventListener('pointerleave', () => {
            if (activeSpot) {
                activeSpot.style.setProperty('--spot-o', '0');
                activeSpot = null;
            }
        });

        // Subtle museum 3D tilt for framed certificates
        document.querySelectorAll('[data-tilt]').forEach((card) => {
            card.addEventListener('pointermove', (e) => {
                const rect = card.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
                const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
                const rx = (-ny * 6.5).toFixed(2);
                const ry = (nx * 6.5).toFixed(2);
                card.style.transition = 'transform 0.14s ease-out';
                card.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
            });
            card.addEventListener('pointerleave', () => {
                card.style.transition = 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)';
                card.style.transform = '';
            });
        });
    }

    // ======================================================================
    // 8. 16 CERTIFICATES ARCHIVE
    // ======================================================================
    let activeCertFilter = 'all';
    let activeCertView = 'marquee';

    function createCertCardHTML(cert, index) {
        return `
            <article class="cert-card" data-cert-idx="${index}" data-cursor="VIEW" tabindex="0" role="button" aria-label="查看证书：${cert.name}">
                <div class="cert-thumb" data-spotlight>
                    <img src="${cert.image}" alt="${cert.name}" loading="lazy" decoding="async">
                </div>
                <div class="cert-meta">
                    <h3 class="cert-title">${cert.name}</h3>
                    <span class="cert-date">${cert.date}</span>
                </div>
            </article>
        `;
    }

    function renderCertGrid() {
        const grid = document.getElementById('certsGrid');
        if (!grid) return;
        const list = CERTIFICATES
            .map((cert, idx) => ({ cert, idx }))
            .filter(({ cert }) => activeCertFilter === 'all' || cert.category === activeCertFilter);
        grid.innerHTML = list.map(({ cert, idx }) => createCertCardHTML(cert, idx)).join('');
    }

    function setCertView(view) {
        activeCertView = view;
        document.querySelectorAll('[data-cert-view]').forEach((btn) => {
            btn.classList.toggle('is-active', btn.dataset.certView === view);
        });
        document.getElementById('certsMarqueeStage')?.classList.toggle('is-hidden', view !== 'marquee');
        document.getElementById('certsGrid')?.classList.toggle('is-hidden', view !== 'grid');
    }

    function initCertMarqueeMotion(rowTop, rowBottom) {
        const stage = document.getElementById('certsMarqueeStage');
        if (!stage || !rowTop || !rowBottom) return;

        const tracks = [
            { el: rowTop, dir: 1, baseSpeed: 76, pos: 0, factor: 1, targetFactor: 1, half: 0 },
            { el: rowBottom, dir: -1, baseSpeed: 68, pos: 0, factor: 1, targetFactor: 1, half: 0 }
        ];

        function measure() {
            tracks.forEach((t) => {
                const midCard = t.el.children[8];
                t.half = midCard && midCard.offsetLeft > 0 ? midCard.offsetLeft : t.el.scrollWidth / 2;
            });
        }
        measure();
        window.addEventListener('resize', measure, { passive: true });

        tracks.forEach((t) => {
            t.el.addEventListener('pointerenter', () => { t.targetFactor = 0.14; });
            t.el.addEventListener('pointerleave', () => { t.targetFactor = 1.0; });
        });

        let inView = true;
        if ('IntersectionObserver' in window) {
            new IntersectionObserver((entries) => {
                inView = entries[0]?.isIntersecting ?? true;
            }, { threshold: 0.01 }).observe(stage);
        }

        let lastNow = performance.now();
        function tickMarquee(now) {
            requestAnimationFrame(tickMarquee);
            const dt = Math.min((now - lastNow) / 1000, 0.05);
            lastNow = now;

            if (!inView || activeCertView !== 'marquee') return;
            const mobileScale = window.innerWidth <= 680 ? 0.65 : 1.0;
            tracks.forEach((t) => {
                if (t.half <= 0) measure();
                if (t.half <= 0) return;

                t.factor += (t.targetFactor - t.factor) * 0.08;
                t.pos += t.dir * t.baseSpeed * mobileScale * t.factor * dt;
                // Sub-pixel seamless wrap using exact duplicate start offset
                t.pos = ((t.pos % t.half) + t.half) % t.half;
                t.el.style.transform = `translate3d(${(-t.pos).toFixed(2)}px, 0, 0)`;
            });
        }
        requestAnimationFrame(tickMarquee);
    }

    function initCertificatesControls() {
        const rowTop = document.getElementById('marqueeRowTop');
        const rowBottom = document.getElementById('marqueeRowBottom');
        if (rowTop && rowBottom) {
            const topCards = CERTIFICATES.slice(0, 8).map((c, i) => createCertCardHTML(c, i)).join('');
            const bottomCards = CERTIFICATES.slice(8, 16).map((c, i) => createCertCardHTML(c, i + 8)).join('');
            rowTop.innerHTML = topCards + topCards;
            rowBottom.innerHTML = bottomCards + bottomCards;
            initCertMarqueeMotion(rowTop, rowBottom);
        }
        renderCertGrid();

        document.querySelectorAll('[data-cert-filter]').forEach((tab) => {
            tab.addEventListener('click', () => {
                activeCertFilter = tab.dataset.certFilter;
                document.querySelectorAll('[data-cert-filter]').forEach((p) => p.classList.toggle('is-active', p === tab));
                renderCertGrid();
                if (activeCertFilter !== 'all' && activeCertView !== 'grid') setCertView('grid');
            });
        });

        document.querySelectorAll('[data-cert-view]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const target = btn.dataset.certView;
                if (target === 'marquee') {
                    activeCertFilter = 'all';
                    document.querySelectorAll('[data-cert-filter]').forEach((p) => {
                        p.classList.toggle('is-active', p.dataset.certFilter === 'all');
                    });
                    renderCertGrid();
                }
                setCertView(target);
            });
        });

        const archiveSec = document.getElementById('archive');
        archiveSec?.addEventListener('click', (e) => {
            const card = e.target.closest('.cert-card');
            if (!card) return;
            const idx = Number(card.dataset.certIdx);
            if (!Number.isNaN(idx)) openCertLightbox(idx);
        });
        archiveSec?.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            const card = e.target.closest('.cert-card');
            if (!card) return;
            e.preventDefault();
            const idx = Number(card.dataset.certIdx);
            if (!Number.isNaN(idx)) openCertLightbox(idx);
        });
    }

    // ======================================================================
    // 9. CONTACTS
    // ======================================================================
    function initContacts() {
        const container = document.getElementById('contactRows');
        if (!container) return;
        container.innerHTML = CONTACTS.map((c, i) => `
            <div class="contact-row">
                <span class="contact-label">${c.label}</span>
                <a class="contact-val" href="${c.href}" ${c.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${c.value}</a>
                <button type="button" class="contact-copy" data-copy-idx="${i}">复制</button>
            </div>
        `).join('');

        container.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-copy-idx]');
            if (!btn) return;
            const item = CONTACTS[Number(btn.dataset.copyIdx)];
            if (item) copyText(item.copy);
        });
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(
                () => showToast('已复制：' + text),
                () => fallbackCopy(text)
            );
        } else {
            fallbackCopy(text);
        }
    }

    function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            showToast('已复制：' + text);
        } catch (_) {
            showToast('请手动复制：' + text);
        }
        document.body.removeChild(ta);
    }

    // ======================================================================
    // 10. FULLSCREEN LIGHTBOX
    // ======================================================================
    let lightboxItems = [];
    let lightboxIndex = 0;

    function openLightbox(items, startIndex) {
        lightboxItems = items;
        lightboxIndex = startIndex;
        renderLightboxItem();
        const modal = document.getElementById('lightbox');
        if (!modal) return;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        const modal = document.getElementById('lightbox');
        if (!modal) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function renderLightboxItem() {
        const item = lightboxItems[lightboxIndex];
        if (!item) return;
        document.getElementById('lightboxImg').src = item.image;
        document.getElementById('lightboxImg').alt = item.title;
        document.getElementById('lightboxKicker').textContent = item.kicker || '';
        document.getElementById('lightboxTitle').textContent = item.title;
        document.getElementById('lightboxDesc').textContent = item.desc || '';
        document.getElementById('lightboxMeta').innerHTML = (item.meta || [])
            .map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`)
            .join('');
        document.getElementById('lightboxNav').style.display = lightboxItems.length > 1 ? 'flex' : 'none';
    }

    function openCertLightbox(startIdx) {
        const items = CERTIFICATES.map((c, i) => ({
            image: c.image,
            kicker: `${String(i + 1).padStart(2, '0')} / ${String(CERTIFICATES.length).padStart(2, '0')}`,
            title: c.name,
            desc: c.desc,
            meta: [
                ['机构', c.issuer],
                ['日期', c.date]
            ]
        }));
        openLightbox(items, startIdx);
    }

    function openShenferLightbox(startIdx) {
        const items = SHENFER_SCREENS.map((s, i) => ({
            image: s.image,
            kicker: `SHENFER UI · ${String(i + 1).padStart(2, '0')} / ${String(SHENFER_SCREENS.length).padStart(2, '0')}`,
            title: s.title,
            desc: s.desc,
            meta: [
                ['我的职责', '交互设计与多端原型'],
                ['设计规模', '77 页 · 253 交互'],
                ['项目架构', 'iOS / watchOS · 后端与大模型 API']
            ]
        }));
        openLightbox(items, startIdx);
    }

    function initLightbox() {
        const triggers = [...document.querySelectorAll('[data-lightbox-img]')];
        const items = triggers.map((el) => ({
            image: el.dataset.lightboxImg,
            kicker: el.dataset.lightboxMeta || '',
            title: el.dataset.lightboxTitle || '',
            desc: el.dataset.lightboxDesc || '',
            meta: []
        }));

        triggers.forEach((el, idx) => {
            el.addEventListener('click', () => openLightbox(items, idx));
        });

        // Shenfer UI Gallery triggers (reads current data-shenfer-idx dynamically so tab switches stay in sync)
        document.querySelectorAll('[data-shenfer-idx]').forEach((card) => {
            card.addEventListener('click', () => openShenferLightbox(Number(card.dataset.shenferIdx || 0)));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openShenferLightbox(Number(card.dataset.shenferIdx || 0));
                }
            });
        });
        document.getElementById('openShenferGallery')?.addEventListener('click', () => openShenferLightbox(0));

        // Shenfer Bento iOS Module Switcher (记账 <-> 健康)
        const stage = document.getElementById('shenferPhoneStage');
        const slot0 = document.querySelector('[data-shenfer-slot="0"]');
        const slot1 = document.querySelector('[data-shenfer-slot="1"]');
        const img0 = document.getElementById('shenferSlotImg0');
        const img1 = document.getElementById('shenferSlotImg1');
        const tabMap = { billing: [0, 1], health: [2, 3] };

        document.querySelectorAll('[data-shenfer-tab]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const key = btn.dataset.shenferTab;
                const pair = tabMap[key];
                if (!pair || !stage || !img0 || !img1 || !slot0 || !slot1) return;

                document.querySelectorAll('[data-shenfer-tab]').forEach((t) => {
                    const active = t === btn;
                    t.classList.toggle('is-active', active);
                    t.setAttribute('aria-selected', String(active));
                });

                stage.classList.add('is-switching');
                setTimeout(() => {
                    const s0 = SHENFER_SCREENS[pair[0]];
                    const s1 = SHENFER_SCREENS[pair[1]];
                    img0.src = s0.image;
                    img0.alt = s0.title;
                    slot0.dataset.shenferIdx = String(pair[0]);

                    img1.src = s1.image;
                    img1.alt = s1.title;
                    slot1.dataset.shenferIdx = String(pair[1]);

                    stage.classList.remove('is-switching');
                }, 180);
            });
        });

        document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
        document.getElementById('lightbox')?.addEventListener('click', (e) => {
            if (e.target.id === 'lightbox') closeLightbox();
        });
        document.getElementById('lightboxPrev')?.addEventListener('click', () => {
            lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
            renderLightboxItem();
        });
        document.getElementById('lightboxNext')?.addEventListener('click', () => {
            lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
            renderLightboxItem();
        });

        document.addEventListener('keydown', (e) => {
            const modal = document.getElementById('lightbox');
            if (!modal || !modal.classList.contains('is-open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft' && lightboxItems.length > 1) {
                lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
                renderLightboxItem();
            }
            if (e.key === 'ArrowRight' && lightboxItems.length > 1) {
                lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
                renderLightboxItem();
            }
        });

        // PhotoSwipe-inspired mobile touch gestures: horizontal swipe prev/next & swipe-down dismiss
        const lbModal = document.getElementById('lightbox');
        const lbStage = document.getElementById('lightboxStage');
        const lbShell = lbModal?.querySelector('.lightbox-shell');
        const lbImg = document.getElementById('lightboxImg');
        if (lbModal && lbStage && lbShell && lbImg) {
            let startX = 0, startY = 0, dx = 0, dy = 0, axis = null;

            lbStage.addEventListener('touchstart', (e) => {
                if (e.touches.length !== 1) return;
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
                dx = 0;
                dy = 0;
                axis = null;
                lbImg.style.transition = 'none';
                lbShell.style.transition = 'none';
            }, { passive: true });

            lbStage.addEventListener('touchmove', (e) => {
                if (e.touches.length !== 1) return;
                dx = e.touches[0].clientX - startX;
                dy = e.touches[0].clientY - startY;
                if (!axis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
                    axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
                }
                if (axis === 'x' && lightboxItems.length > 1) {
                    lbImg.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`;
                } else if (axis === 'y' && dy > 0) {
                    const p = Math.min(1, dy / 260);
                    lbShell.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0) scale(${(1 - p * 0.06).toFixed(3)})`;
                    lbModal.style.background = `rgba(15, 14, 13, ${(0.92 * (1 - p * 0.65)).toFixed(3)})`;
                }
            }, { passive: true });

            lbStage.addEventListener('touchend', () => {
                lbImg.style.transition = 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
                lbShell.style.transition = 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)';

                if (axis === 'x' && lightboxItems.length > 1 && Math.abs(dx) > 55) {
                    if (dx < 0) {
                        lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
                    } else {
                        lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
                    }
                    renderLightboxItem();
                } else if (axis === 'y' && dy > 95) {
                    closeLightbox();
                }

                lbImg.style.transform = '';
                lbShell.style.transform = '';
                lbModal.style.background = '';
                axis = null;
            }, { passive: true });
        }
    }

    // ======================================================================
    // 11. CURSOR & MAGNETICS
    // ======================================================================
    function initCursorAndMagnetics() {
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (!finePointer) return;

        const dot = document.getElementById('cursorDot');
        const ring = document.getElementById('cursorRing');
        const label = document.getElementById('cursorLabel');
        if (!dot || !ring) return;

        let mx = -100, my = -100, rx = -100, ry = -100;

        document.addEventListener('mousemove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            document.body.classList.add('has-cursor');
            dot.style.left = mx + 'px';
            dot.style.top = my + 'px';

            const cursorTarget = e.target.closest('[data-cursor]');
            if (cursorTarget) {
                if (label) label.textContent = cursorTarget.dataset.cursor || 'VIEW';
                document.body.classList.add('cursor-active');
                document.body.classList.remove('cursor-link');
            } else if (e.target.closest('a, button')) {
                document.body.classList.remove('cursor-active');
                document.body.classList.add('cursor-link');
            } else {
                document.body.classList.remove('cursor-active', 'cursor-link');
            }
        });

        document.addEventListener('mouseleave', () => {
            document.body.classList.remove('has-cursor', 'cursor-active', 'cursor-link');
        });

        function followLoop() {
            rx += (mx - rx) * 0.16;
            ry += (my - ry) * 0.16;
            ring.style.left = rx + 'px';
            ring.style.top = ry + 'px';
            requestAnimationFrame(followLoop);
        }
        requestAnimationFrame(followLoop);

        document.querySelectorAll('.magnetic').forEach((btn) => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - rect.left - rect.width / 2) * 0.24;
                const dy = (e.clientY - rect.top - rect.height / 2) * 0.24;
                btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    // ======================================================================
    // 12. SMOOTH NAVIGATION & BOOT
    // ======================================================================
    function scrollToTarget(selector) {
        smoothScroll.active = false;
        if (selector === '#top' || selector === 'top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        const target = document.querySelector(selector);
        if (!target) return;
        const y = target.getBoundingClientRect().top + window.scrollY - 68;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }

    function initNavigation() {
        document.querySelectorAll('[data-scroll-to], .nav-link').forEach((el) => {
            el.addEventListener('click', (e) => {
                const target = el.dataset.scrollTo || el.getAttribute('href');
                if (target && target.startsWith('#')) {
                    e.preventDefault();
                    scrollToTarget(target);
                }
            });
        });

        document.getElementById('backToTop')?.addEventListener('click', () => scrollToTarget('#top'));
        document.getElementById('mobileDockTop')?.addEventListener('click', () => scrollToTarget('#top'));

        // Vaul-inspired bottom sheet drawer (triggered by floating dock or header button)
        const menuBtn = document.getElementById('mobileMenuBtn');
        const dockMenuBtn = document.getElementById('mobileDockMenu');
        const sheetClose = document.getElementById('mobileSheetClose');
        const sheetBackdrop = document.getElementById('mobileSheetBackdrop');
        const sheetGrab = document.getElementById('mobileSheetGrab');
        const drawer = document.getElementById('mobileDrawer');

        function setSheetOpen(open) {
            if (!drawer) return;
            drawer.classList.toggle('is-open', open);
            drawer.setAttribute('aria-hidden', String(!open));
            sheetBackdrop?.classList.toggle('is-open', open);
            sheetBackdrop?.setAttribute('aria-hidden', String(!open));
            menuBtn?.setAttribute('aria-expanded', String(open));
            dockMenuBtn?.setAttribute('aria-expanded', String(open));
            document.body.style.overflow = open ? 'hidden' : '';
        }

        if (drawer) {
            menuBtn?.addEventListener('click', () => setSheetOpen(!drawer.classList.contains('is-open')));
            dockMenuBtn?.addEventListener('click', () => setSheetOpen(!drawer.classList.contains('is-open')));
            sheetClose?.addEventListener('click', () => setSheetOpen(false));
            sheetBackdrop?.addEventListener('click', () => setSheetOpen(false));

            drawer.querySelectorAll('[data-mobile-link]').forEach((a) => {
                a.addEventListener('click', (e) => {
                    e.preventDefault();
                    setSheetOpen(false);
                    scrollToTarget(a.getAttribute('href'));
                });
            });

            // Vaul swipe-down gesture to dismiss bottom sheet smoothly
            let sheetStartY = 0;
            let sheetDy = 0;
            const dragZone = sheetGrab || drawer;
            dragZone.addEventListener('touchstart', (e) => {
                if (!drawer.classList.contains('is-open') || e.touches.length !== 1) return;
                sheetStartY = e.touches[0].clientY;
                sheetDy = 0;
                drawer.style.transition = 'none';
            }, { passive: true });
            dragZone.addEventListener('touchmove', (e) => {
                if (!drawer.classList.contains('is-open') || e.touches.length !== 1) return;
                sheetDy = Math.max(0, e.touches[0].clientY - sheetStartY);
                drawer.style.transform = `translateY(${sheetDy.toFixed(1)}px)`;
            }, { passive: true });
            dragZone.addEventListener('touchend', () => {
                drawer.style.transition = '';
                drawer.style.transform = '';
                if (sheetDy > 72) setSheetOpen(false);
                sheetDy = 0;
            }, { passive: true });
        }
    }

    function boot() {
        runPreloader();
        initInertialWheel();
        initScrollReveals();
        initNativeScrollEngine();
        initSpotlightAndTilt();
        initCertificatesControls();
        initContacts();
        initLightbox();
        initCursorAndMagnetics();
        initNavigation();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
