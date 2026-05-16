// Main Site Logic for First Air
// لا يحتاج import — Firebase محمّل من CDN في index.html

// Initialize Lucide Icons
const refreshIcons = () => {
    if (window.lucide) lucide.createIcons();
};

refreshIcons();

// --- Dynamic Content Loading (Admin Control) ---
const DEFAULT_SITE_DATA = {
    heroTitle: "فرست اير للصناعات الهندسية",
    heroDesc: "تصنيع مجاري الهواء ومخارج الهواء وإكسسوارات أنظمة التهوية للمشروعات الكبرى في مصر منذ 2009، بدقة هندسية واعتمادات جودة عالمية.",
    heroBgUrl: "",
    heroVideoUrl: "assets/first-air-hero.mp4",
    aboutImageUrl: "assets/hero.png",
    statYear: "2009",
    statProjects: "+500",
    aboutText: "تعد شركة فرست اير من الشركات الرائدة في مصر في تصنيع مجاري الهواء (Ductwork) وأنظمة التهوية. بفضل التزامنا بالابتكار والتميز، استطعنا كسب ثقة كبرى المكاتب الاستشارية والمقاولين في السوق المصري.",
    phone: "01065550024",
    whatsapp: "01065550024",
    email: "Info@FirstAir-eg.com",
    facebookLink: "https://www.facebook.com/firstaireg",
    linkedinLink: "#",
    telegramLink: "#",
    locationLink: "#",
    projectsTitle: "References Projects",
    products: [
        { id: 1, title: "Duct Works", desc: "تصنيع مجاري الهواء Galvanized وBlack Steel بدقة قص وتشكيل عالية للمشروعات الكبرى.", specs: "Galvanized Steel, Black Steel, Stainless Steel, Duct Insulation", icon: "blocks", imageUrl: "" },
        { id: 2, title: "Air Outlets", desc: "مخارج هواء بتصميمات متعددة تحقق توزيع هواء متوازن ومظهر معماري أنيق.", specs: "Supply Grilles, Ceiling Diffusers, Linear Slot, Swirl Diffuser", icon: "wind", imageUrl: "" },
        { id: 3, title: "Air Control", desc: "حلول تحكم في تدفق الهواء والحريق لضمان الأمان وكفاءة التشغيل داخل المنشآت.", specs: "Volume Control Dampers, Fire Dampers, Non-return Dampers", icon: "sliders-horizontal", imageUrl: "" },
        { id: 4, title: "Cable Management", desc: "أنظمة حاملات كابلات متكاملة للمباني الإدارية والمصانع ومراكز البيانات.", specs: "Cable Tray, Cable Trunk, Cable Ladder, Accessories", icon: "cable", imageUrl: "" },
        { id: 5, title: "Garbage Chutes", desc: "أنظمة شوت نفايات للمباني السكنية والتجارية بخامات آمنة وسهلة الصيانة.", specs: "Stainless Steel Chutes, Cleaning System, Fire Rated Doors", icon: "building-2", imageUrl: "" },
        { id: 6, title: "Accessories", desc: "إكسسوارات دكت ومخمدات صوت وPlenum Boxes لتكامل منظومة التهوية بالكامل.", specs: "Plenum Box, Sound Attenuators, Flexible Connectors", icon: "settings-2", imageUrl: "" }
    ],
    services: [
        { id: 1, title: "Technical Design", desc: "دراسة المخططات وحساب الأحمال وتصميم مسارات دكت عملية وقابلة للتنفيذ.", icon: "drafting-compass", imageUrl: "" },
        { id: 2, title: "Manufacturing", desc: "تصنيع باستخدام ماكينات CNC وخامات معتمدة مع متابعة جودة داخلية.", icon: "factory", imageUrl: "" },
        { id: 3, title: "Supply & Installation", desc: "توريد وتركيب متكامل للمشروعات مع تنسيق كامل مع المقاول والاستشاري.", icon: "hard-hat", imageUrl: "" },
        { id: 4, title: "Maintenance & Support", desc: "دعم فني وصيانة دورية للحفاظ على كفاءة الأنظمة بعد التسليم.", icon: "wrench", imageUrl: "" }
    ],
    gallery: [
        { id: 1, type: "image", url: "assets/hero.png", caption: "منطقة تصنيع مجاري الهواء" },
        { id: 2, type: "image", url: "assets/airflow.png", caption: "تصميم يوضح حركة الهواء داخل النظام" },
        { id: 3, type: "image", url: "assets/certificates.png", caption: "اعتمادات وشهادات الجودة" }
    ]
};

const readSavedData = () => {
    try {
        return JSON.parse(localStorage.getItem('firstAirData')) || {};
    } catch (error) {
        return {};
    }
};

const pickList = (savedList, defaultList) => (
    Array.isArray(savedList) && savedList.length > 0 ? savedList : defaultList
);

const getSiteData = () => {
    const savedData = readSavedData();
    return {
        ...DEFAULT_SITE_DATA,
        ...savedData,
        products: pickList(savedData.products, DEFAULT_SITE_DATA.products),
        services: pickList(savedData.services, DEFAULT_SITE_DATA.services),
        gallery: pickList(savedData.gallery, DEFAULT_SITE_DATA.gallery),
        process: pickList(savedData.process, null)
    };
};

const formatHeroTitle = (title) => {
    const cleanTitle = (title || DEFAULT_SITE_DATA.heroTitle).trim();
    const parts = cleanTitle.split(' ');
    if (parts.length < 3) return cleanTitle;
    return `${parts.slice(0, 2).join(' ')} <br><span class="gradient-text">${parts.slice(2).join(' ')}</span>`;
};

const loadSiteData = () => {
    const savedData = getSiteData();

    // Update Hero
    const heroTitle = document.querySelector('#hero h1');
    const heroDesc = document.querySelector('#hero p');
    const heroBg = document.querySelector('.hero-bg');
    const heroVideo = document.querySelector('.hero-video');

    if (heroBg && savedData.heroBgUrl && !/\.(mp4|webm|ogg)(\?.*)?$/i.test(savedData.heroBgUrl)) {
        heroBg.style.backgroundImage = `url('${savedData.heroBgUrl}')`;
    }

    const videoUrl = savedData.heroVideoUrl || (/\.(mp4|webm|ogg)(\?.*)?$/i.test(savedData.heroBgUrl) ? savedData.heroBgUrl : "");
    if (heroVideo && videoUrl) {
        const source = heroVideo.querySelector('source');
        if (source && source.getAttribute('src') !== videoUrl) {
            source.setAttribute('src', videoUrl);
            heroVideo.load();
        }
    }
    if (heroTitle && savedData.heroTitle) {
        heroTitle.innerHTML = formatHeroTitle(savedData.heroTitle);
    }
    if (heroDesc && savedData.heroDesc) heroDesc.innerText = savedData.heroDesc;

    // Update Stats
    const statsItems = document.querySelectorAll('.stat-number');
    if (statsItems.length >= 2) {
        if (savedData.statYear) statsItems[0].innerText = savedData.statYear;
        if (savedData.statProjects) statsItems[1].innerText = savedData.statProjects;
    }

    // Update About
    const aboutP = document.querySelector('.about-text p');
    const aboutImg = document.querySelector('.about-image img');
    if (aboutP && savedData.aboutText) aboutP.innerText = savedData.aboutText;
    if (aboutImg && savedData.aboutImageUrl) aboutImg.src = savedData.aboutImageUrl;

    // Update Contact info
    const phoneSpan = document.querySelector('.method [data-lucide="phone"] + span');
    const whatsappSpan = document.querySelector('#contact-method-whatsapp span');
    const emailSpan = document.querySelector('.method [data-lucide="mail"] + span');
    if (phoneSpan && savedData.phone) phoneSpan.innerText = savedData.phone;
    if (whatsappSpan && savedData.whatsapp) whatsappSpan.innerText = savedData.whatsapp;
    if (emailSpan && savedData.email) emailSpan.innerText = savedData.email;

    // Update Social Links
    const facebookLinks = document.querySelectorAll('a[title="Facebook"]');
    const linkedinLinks = document.querySelectorAll('a[title="LinkedIn"]');
    const telegramLinks = document.querySelectorAll('a[title="Telegram"]');
    const locationLinks = document.querySelectorAll('a[title="Location"]');

    if (savedData.facebookLink) facebookLinks.forEach(a => a.href = savedData.facebookLink);
    if (savedData.linkedinLink) linkedinLinks.forEach(a => a.href = savedData.linkedinLink);
    if (savedData.telegramLink) telegramLinks.forEach(a => a.href = savedData.telegramLink);
    if (savedData.locationLink) locationLinks.forEach(a => a.href = savedData.locationLink);

    // Update Address Text
    const addressSpan = document.querySelector('.method [data-lucide="map-pin"] + span');
    if (addressSpan && savedData.addressText) addressSpan.innerText = savedData.addressText;

    // Dynamic Products Rendering
    if (savedData.products) {
        const productsGrid = document.querySelector('.products-grid');
        if (productsGrid) {
            productsGrid.innerHTML = savedData.products.map(p => `
                <div class="product-card">
                    <div class="product-icon">
                        ${p.imageUrl ? `<img src="${p.imageUrl}" alt="${p.title}">` : `<i data-lucide="${p.icon || 'package'}"></i>`}
                    </div>
                    <h3>${p.title}</h3>
                    <p>${p.desc}</p>
                    <ul class="product-specs">
                        ${p.specs ? p.specs.split(',').map(s => `<li>${s.trim()}</li>`).join('') : ''}
                    </ul>
                </div>
            `).join('');
        }
    }

    // Dynamic Services Rendering
    if (savedData.services) {
        const servicesGrid = document.querySelector('.services-grid');
        if (servicesGrid) {
            servicesGrid.innerHTML = savedData.services.map(s => `
                <div class="product-card">
                    <div class="product-icon">
                        ${s.imageUrl ? `<img src="${s.imageUrl}" alt="${s.title}">` : `<i data-lucide="${s.icon || 'wrench'}"></i>`}
                    </div>
                    <h3>${s.title}</h3>
                    <p>${s.desc}</p>
                </div>
            `).join('');
        }
    }

    // Dynamic Projects Rendering
    if (savedData.projects) {
        const tableBody = document.querySelector('.table-body');
        const projectsH2 = document.querySelector('#projects h2');
        if (projectsH2 && savedData.projectsTitle) projectsH2.innerText = savedData.projectsTitle;
        
        if (tableBody) {
            tableBody.innerHTML = savedData.projects.map((p, index) => `
                <div class="table-row" data-category="${p.category}">
                    <div class="col-id">${index + 1}</div>
                    <div class="col-name-en">${p.nameEn}</div>
                    <div class="col-name-ar">${p.nameAr}</div>
                    <div class="col-dept">${p.category}</div>
                </div>
            `).join('');
        }
    }

    // Dynamic Process Rendering
    const processTag = document.querySelector('#process .section-tag');
    const processH2 = document.querySelector('#process .section-header h2');
    if (processTag && savedData.processTag) processTag.innerText = savedData.processTag;
    if (processH2 && savedData.processTitle) processH2.innerText = savedData.processTitle;

    if (savedData.process) {
        const processGrid = document.querySelector('.process-grid');
        if (processGrid) {
            processGrid.innerHTML = savedData.process.map((p, index) => `
                <div class="process-item">
                    <div class="process-num">${String(index + 1).padStart(2, '0')}</div>
                    <h3>${p.title}</h3>
                    <p>${p.desc}</p>
                </div>
            `).join('');
        }
    }
    // Dynamic Gallery Rendering
    if (savedData.gallery && savedData.gallery.length > 0) {
        const galleryGrid = document.getElementById('gallery-grid');
        if (galleryGrid) {
            galleryGrid.innerHTML = savedData.gallery.map((item, index) => {
                if (item.type === 'video') {
                    const videoId = getYouTubeId(item.url);
                    const thumb = videoId
                        ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                        : '';
                    return `
                        <div class="gallery-item is-video" onclick="openLightbox(${index})">
                            ${thumb ? `<img src="${thumb}" alt="${item.caption || 'Video'}">` : `<div style="width:100%;height:100%;background:#111a2e;display:flex;align-items:center;justify-content:center;color:#00d4ff;font-size:0.9rem">YouTube Video</div>`}
                            <div class="play-btn">
                                <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                            </div>
                            <div class="gallery-overlay"><span class="gallery-caption">${item.caption || ''}</span></div>
                        </div>`;
                } else {
                    return `
                        <div class="gallery-item" onclick="openLightbox(${index})">
                            <img src="${item.url}" alt="${item.caption || 'Gallery Image'}" loading="lazy">
                            <div class="gallery-overlay"><span class="gallery-caption">${item.caption || ''}</span></div>
                        </div>`;
                }
            }).join('');
        }
    }

    // Re-initialize icons for dynamic content
    refreshIcons();
};

// --- YouTube ID Helper ---
function getYouTubeId(url) {
    if (!url) return null;
    const patterns = [
        /youtube\.com\/watch\?v=([^&]+)/,
        /youtu\.be\/([^?]+)/,
        /youtube\.com\/embed\/([^?]+)/
    ];
    for (const p of patterns) {
        const m = url.match(p);
        if (m) return m[1];
    }
    return null;
}

// --- Lightbox Logic ---
let _galleryData = [];

window.openLightbox = (index) => {
    const savedData = getSiteData();
    _galleryData = savedData.gallery || [];
    const item = _galleryData[index];
    if (!item) return;

    const lb = document.getElementById('lightbox');
    const media = document.getElementById('lightbox-media');
    const caption = document.getElementById('lightbox-caption');

    if (item.type === 'video') {
        const videoId = getYouTubeId(item.url);
        if (videoId) {
            media.innerHTML = `<iframe width="854" height="480" src="https://www.youtube.com/embed/${videoId}?autoplay=1" frameborder="0" allowfullscreen allow="autoplay"></iframe>`;
        }
    } else {
        media.innerHTML = `<img src="${item.url}" alt="${item.caption || ''}">`;
    }
    caption.innerText = item.caption || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
};

window.closeLightbox = () => {
    const lb = document.getElementById('lightbox');
    lb.classList.remove('open');
    document.getElementById('lightbox-media').innerHTML = '';
    document.body.style.overflow = '';
};

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});

// --- GSAP Animations ---
const hasGsap = window.gsap && window.ScrollTrigger;

if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Entrance
    const tl = gsap.timeline();
    tl.from('.logo', { y: -50, opacity: 0, duration: 1 })
      .from('.nav-links li', { y: -20, opacity: 0, stagger: 0.1 }, '-=0.5')
      .from('.hero-content h1', { x: -100, opacity: 0, duration: 1 }, '-=0.5')
      .from('.hero-content p', { opacity: 0, y: 20, duration: 0.8 }, '-=0.4')
      .from('.hero-btns', { opacity: 0, scale: 0.8, duration: 0.5 }, '-=0.4');

    // Reveal Sections on Scroll
    const revealElements = document.querySelectorAll('#air-360, #about, #products, #certificates, #contact, #approvals, #process, #projects, #quality, #gallery');

    revealElements.forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });
    });
}

// --- 360 Experience Controls ---
const viewLabels = {
    manufacturing: 'CNC formed ductwork with balanced airflow',
    airflow: 'Animated airflow path across supply and branch ducts',
    quality: 'Quality checkpoints for leakage, finishing, and safety'
};

document.addEventListener('click', (e) => {
    const control = e.target.closest('.control-btn');
    if (!control) return;

    document.querySelectorAll('.control-btn').forEach(btn => btn.classList.remove('active'));
    control.classList.add('active');

    const airSystem = document.getElementById('air-system');
    const label = document.getElementById('air-360-label');
    const view = control.getAttribute('data-view');

    if (airSystem) {
        airSystem.dataset.view = view;
        airSystem.classList.add('paused');
        setTimeout(() => airSystem.classList.remove('paused'), 500);
    }

    if (label) label.innerText = viewLabels[view] || viewLabels.manufacturing;
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Form handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'جاري الإرسال...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerText = 'تم الإرسال بنجاح!';
            btn.style.background = '#10b981';
            contactForm.reset();
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 1500);
        }, 1500);
    });
}

// --- Projects Filtering Logic ---
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        const btn = e.target;
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectRows = document.querySelectorAll('.table-row');

        // Update active button
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectRows.forEach(row => {
            const category = row.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                row.style.display = 'grid';
                if (hasGsap) {
                    gsap.fromTo(row, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 });
                }
            } else {
                row.style.display = 'none';
            }
        });
    }
});
// --- Mobile Menu Toggle ---
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        refreshIcons();
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').setAttribute('data-lucide', 'menu');
            refreshIcons();
        });
    });
}

// Re-initialize icons more robustly
document.addEventListener('DOMContentLoaded', async () => {
    // 1. Fast initial render from LocalStorage (instant)
    loadSiteData();
    refreshIcons();

    // 2. Fetch fresh data from Firebase in background
    try {
        const freshData = await loadData();
        if (freshData) {
            // Save to localStorage so loadSiteData() picks it up
            localStorage.setItem('firstAirData', JSON.stringify(freshData));
            // Re-render with the latest data
            loadSiteData();
            refreshIcons();
        }
    } catch (err) {
        console.warn('Firebase fetch skipped, using local data.', err);
    }
});

// Fallback for immediate execution if needed
setTimeout(() => {
    refreshIcons();
}, 500);
