/* main.js — optimized and small */

/* Helpers */
const q = sel => document.querySelector(sel);
const qa = sel => Array.from(document.querySelectorAll(sel));

/* Cached DOM */
const loader = q('#loader');
const mobileToggle = q('#mobile-menu');
const navLinks = q('#navLinks');
const homeContent = q('#homeContent');
const carClean = q('.car-clean');
const carDirty = q('.car-dirty');
const pct = q('#pct');
const barFill = q('#barFill');
const stage = q('#stage');
const sliderTrack = q('#sliderTrack');
const prevBtn = q('.prev');
const nextBtn = q('.next');
const footerMapWrap = q('#footerMapWrap');

let animationHeight = window.innerHeight * 2;
let rafId = null;
let hasScrolledToContent = false;

/* --------------- Loader --------------- */
window.addEventListener('load', () => {
    // hide loader smoothly
    document.body.classList.add('loaded');
    if (loader) loader.setAttribute('aria-hidden', 'true');
});

/* --------------- Hamburger --------------- */
mobileToggle?.addEventListener('click', () => {
    const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('active');
    mobileToggle.classList.toggle('active');
});

/* --------------- Responsive resize --------------- */
function recalc() {
    animationHeight = window.innerHeight * 2;
}
window.addEventListener('resize', () => {
    // debounce
    clearTimeout(window.__resizetimer);
    window.__resizetimer = setTimeout(recalc, 120);
});

/* --------------- Scroll animation (rAF loop) --------------- */
function updateScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const progress = Math.min(scrollY / animationHeight, 1);

    // update car opacities
    if (carClean) carClean.style.opacity = String(progress);
    if (carDirty) carDirty.style.opacity = String(1 - progress);

    // HUD updates
    const pctVal = Math.round(progress * 100);
    if (pct) pct.textContent = `${pctVal}%`;
    if (barFill) barFill.style.width = `${pctVal}%`;

    // reveal home content & auto-scroll once
    if (progress >= 1 && !hasScrolledToContent) {
        hasScrolledToContent = true;
        homeContent?.classList.add('visible');
        // Auto scroll after small delay
        setTimeout(() => {
            homeContent?.scrollIntoView({ behavior: 'smooth' });
        }, 700);
    } else if (progress < 1 && hasScrolledToContent) {
        hasScrolledToContent = false;
        homeContent?.classList.remove('visible');
    }

    rafId = requestAnimationFrame(updateScroll);
}
rafId = requestAnimationFrame(updateScroll);

/* --------------- Gallery slider (auto + manual) --------------- */
let slideIndex = 0;
const slides = qa('.slide');
let slideWidth = slides[0]?.offsetWidth || 260;
let autoSlideTimer = null;

function updateSlideWidth() {
    slideWidth = slides[0]?.offsetWidth || 260;
}
window.addEventListener('resize', () => {
    clearTimeout(window.__slideRes);
    window.__slideRes = setTimeout(() => {
        updateSlideWidth();
        moveTo(slideIndex);
    }, 120);
});

function moveTo(i) {
    const maxIndex = Math.max(0, slides.length - Math.floor((q('.slider-track-wrap').offsetWidth) / slideWidth));
    if (i < 0) i = 0;
    if (i > slides.length - 1) i = slides.length - 1;
    slideIndex = i;
    sliderTrack.style.transform = `translateX(${-(slideWidth + 12) * slideIndex}px)`;
}

nextBtn?.addEventListener('click', () => { moveTo(slideIndex + 1); resetAuto(); });
prevBtn?.addEventListener('click', () => { moveTo(slideIndex - 1); resetAuto(); });

function autoSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    moveTo(slideIndex);
}
function resetAuto() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(autoSlide, 4000);
}
updateSlideWidth();
resetAuto();

/* --------------- Lazy-load footer map when near footer --------------- */
let mapLoaded = false;
function tryLoadMap() {
    if (mapLoaded) return;
    const rect = footerMapWrap.getBoundingClientRect();
    if (rect.top < window.innerHeight + 200) {
        // insert iframe
        const iframe = document.createElement('iframe');
        iframe.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.6306679740017!2d73.0765664!3d19.0400762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3e400cd9149%3A0x6655f1fe1d6584ac!2sCar%20Culture%20Detailing%20studio!5e0!3m2!1sen!2sin!4v1731143133000!5m2!1sen!2sin";
        iframe.width = "100%";
        iframe.height = "220";
        iframe.style.border = "0";
        iframe.loading = "lazy";
        iframe.referrerPolicy = "no-referrer-when-downgrade";
        footerMapWrap.innerHTML = "";
        footerMapWrap.appendChild(iframe);
        mapLoaded = true;
    }
}
window.addEventListener('scroll', () => {
    // throttle map load check
    if (window.__mapThrottle) return;
    window.__mapThrottle = true;
    setTimeout(() => { tryLoadMap(); window.__mapThrottle = false; }, 150);
});

/* --------------- Accessibility: keyboard nav for carousel --------------- */
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') moveTo(slideIndex + 1);
    if (e.key === 'ArrowLeft') moveTo(slideIndex - 1);
});

/* --------------- Clean up on unload --------------- */
window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(rafId);
    clearInterval(autoSlideTimer);
});


/* script.js - unified, robust, touch-friendly, minimal */

/* helpers */