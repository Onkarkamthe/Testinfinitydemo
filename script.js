/* ── PAGE LOADER ── */
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('out');
        document.body.style.overflow = '';
    }, 2300);
});
document.body.style.overflow = 'hidden';

/* ── NAV SCROLL STATE ── */
const nav = document.getElementById('nav');
const onScroll = () => {
    nav.classList.toggle('stuck', window.scrollY > 60);
};
window.addEventListener('scroll', onScroll, { passive: true });

/* ── MOBILE MENU ── */
const ham = document.getElementById('ham');
const mobMenu = document.getElementById('mob-menu');

function toggleMenu() {
    const open = mobMenu.classList.toggle('open');
    ham.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
}
function closeMenu() {
    mobMenu.classList.remove('open');
    ham.classList.remove('open');
    document.body.style.overflow = '';
}

/* ── CUSTOM CURSOR ── */
const dot = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
if (dot && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    (function loop() {
        rx += (mx - rx) * 0.14;
        ry += (my - ry) * 0.14;
        dot.style.transform = `translate(${mx}px,${my}px)`;
        ring.style.transform = `translate(${rx}px,${ry}px)`;
        requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a,button,.svc-card,.faq-q,.gi,.insta-item,.ba-wrap').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('big'));
        el.addEventListener('mouseleave', () => ring.classList.remove('big'));
    });
}

/* ── SCROLL REVEAL ── */
const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); }
    });
}, { threshold: 0.12 });
document.querySelectorAll('.rv').forEach(el => revObs.observe(el));

/* ── GALLERY TAB SWITCH (default: grid) ── */
const galBa = document.getElementById('gal-ba');
const galGrid = document.getElementById('gal-grid');
// Set initial default: grid visible, first tab active
document.querySelector('.gal-tabs .gal-tab:first-child').classList.add('on');
galGrid.style.display = 'block';
galBa.style.display = 'none';

function switchGalTab(mode, btn) {
    document.querySelectorAll('.gal-tab').forEach(t => t.classList.remove('on'));
    btn.classList.add('on');
    galBa.style.display = mode === 'ba' ? '' : 'none';
    galGrid.style.display = mode === 'grid' ? 'block' : 'none';
}

/* ── BEFORE / AFTER SLIDER ── */
const baWrap = document.getElementById('baWrap');
const baAfter = document.getElementById('baAfter');
const baLine = document.getElementById('baLineWrap');
if (baWrap) {
    let dragging = false;
    function setPos(clientX) {
        const rect = baWrap.getBoundingClientRect();
        let pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
        baAfter.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
        baLine.style.left = pct + '%';
    }
    baWrap.addEventListener('mousedown', e => { dragging = true; setPos(e.clientX); });
    baWrap.addEventListener('touchstart', e => { dragging = true; setPos(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('mousemove', e => { if (dragging) setPos(e.clientX); });
    window.addEventListener('touchmove', e => { if (dragging) setPos(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('mouseup', () => dragging = false);
    window.addEventListener('touchend', () => dragging = false);
}

/* ── TESTIMONIALS — JS‑driven carousel (drag/swipe + auto‑scroll) ── */
(function() {
    const viewport = document.getElementById('testiViewport');
    const track = document.getElementById('testiTrack');
    if (!viewport || !track) return;

    let pos = 0;
    const speed = 0.6;
    let paused = false;
    let manualPause = false;
    let dragging = false;
    let startX = 0;
    let startPos = 0;
    let resumeTimer = null;
    let loopWidth = 0;
    const dotContainer = document.getElementById('testiDots');
    const allCards = track.querySelectorAll('.testi-card');
    const uniqueCount = allCards.length / 2;
    let dotIndex = 0;

    function measure() {
        loopWidth = track.scrollWidth / 2;
    }
    measure();
    window.addEventListener('resize', measure);

    if (dotContainer && uniqueCount > 0) {
        dotContainer.innerHTML = '';
        for (let i = 0; i < Math.min(uniqueCount, 5); i++) {
            const d = document.createElement('div');
            d.className = 'tc-dot' + (i === 0 ? ' on' : '');
            d.addEventListener('click', () => {});
            dotContainer.appendChild(d);
        }
    }

    function updateDot() {
        if (!dotContainer || uniqueCount <= 1) return;
        const cardWidth = track.firstElementChild.getBoundingClientRect().width;
        if (!cardWidth) return;
        const activeIndex = Math.round(Math.abs(pos) / cardWidth) % uniqueCount;
        if (activeIndex !== dotIndex) {
            const dots = dotContainer.querySelectorAll('.tc-dot');
            dots.forEach((d, i) => d.classList.toggle('on', i === activeIndex));
            dotIndex = activeIndex;
        }
    }

    function animate() {
        if (!dragging && !paused) {
            pos -= speed;
            if (Math.abs(pos) >= loopWidth) pos += loopWidth;
        }
        track.style.transform = `translateX(${pos}px)`;
        updateDot();
        requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);

    function normalize() {
        if (loopWidth <= 0) return;
        while (pos > 0) pos -= loopWidth;
        while (pos < -loopWidth) pos += loopWidth;
    }

    function dragStart(clientX) {
        dragging = true;
        paused = true;
        startX = clientX;
        startPos = pos;
        clearTimeout(resumeTimer);
    }
    function dragMove(clientX) {
        if (!dragging) return;
        pos = startPos + (clientX - startX);
    }
    function dragEnd() {
        if (!dragging) return;
        dragging = false;
        normalize();
        if (!manualPause) {
            resumeTimer = setTimeout(() => { paused = false; }, 1200);
        }
    }

    viewport.addEventListener('mousedown', e => dragStart(e.clientX));
    window.addEventListener('mousemove', e => dragMove(e.clientX));
    window.addEventListener('mouseup', dragEnd);

    viewport.addEventListener('touchstart', e => dragStart(e.touches[0].clientX), { passive: true });
    viewport.addEventListener('touchmove', e => dragMove(e.touches[0].clientX), { passive: true });
    viewport.addEventListener('touchend', dragEnd);

    viewport.addEventListener('mouseenter', () => {
        if (!manualPause) { paused = true; clearTimeout(resumeTimer); }
    });
    viewport.addEventListener('mouseleave', () => {
        if (!manualPause && !dragging) {
            resumeTimer = setTimeout(() => { paused = false; }, 400);
        }
    });

    window.pauseTesti = function() {
        manualPause = true;
        paused = true;
        clearTimeout(resumeTimer);
    };
    window.resumeTesti = function() {
        manualPause = false;
        paused = false;
    };
})();

/* ── INSTAGRAM — INFINITE AUTO‑SCROLL WITH DRAG/SWIPE ── */
(function() {
    const instaWrap = document.getElementById('instaWrap');
    const instaTrack = document.getElementById('instaTrack');
    if (!instaWrap || !instaTrack) return;

    let pos = 0;
    const speed = 0.55;
    let dragging = false;
    let paused = false;
    let startX = 0;
    let startPos = 0;
    let resumeTimer = null;
    let loopWidth = 0;

    function measure() { loopWidth = instaTrack.scrollWidth / 2; }
    measure();
    window.addEventListener('resize', measure);

    function frame() {
        if (!dragging && !paused) {
            pos -= speed;
            if (Math.abs(pos) >= loopWidth) pos += loopWidth;
        }
        instaTrack.style.transform = `translateX(${pos}px)`;
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    function normalize() {
        if (loopWidth <= 0) return;
        if (pos > 0) pos -= loopWidth;
        if (pos < -loopWidth) pos += loopWidth;
    }

    function dragStart(clientX) {
        dragging = true;
        paused = true;
        startX = clientX;
        startPos = pos;
        instaWrap.classList.add('dragging');
        clearTimeout(resumeTimer);
    }
    function dragMove(clientX) {
        if (!dragging) return;
        pos = startPos + (clientX - startX);
    }
    function dragEnd() {
        if (!dragging) return;
        dragging = false;
        instaWrap.classList.remove('dragging');
        normalize();
        resumeTimer = setTimeout(() => { paused = false; }, 1200);
    }

    instaWrap.addEventListener('mousedown', e => dragStart(e.clientX));
    window.addEventListener('mousemove', e => dragMove(e.clientX));
    window.addEventListener('mouseup', dragEnd);

    instaWrap.addEventListener('touchstart', e => dragStart(e.touches[0].clientX), { passive: true });
    instaWrap.addEventListener('touchmove', e => dragMove(e.touches[0].clientX), { passive: true });
    instaWrap.addEventListener('touchend', dragEnd);

    instaWrap.addEventListener('mouseenter', () => {
        paused = true;
        clearTimeout(resumeTimer);
    });
    instaWrap.addEventListener('mouseleave', () => {
        if (!dragging) {
            resumeTimer = setTimeout(() => { paused = false; }, 400);
        }
    });
})();

/* ── FAQ ACCORDION ── */
function toggleFaq(qEl) {
    const item = qEl.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
}

/* ── DYNAMIC SERVICES BASED ON GENDER ── */
const maleServices = [
    { group: 'Hair', options: ['Hair Cut & Styling','Beard Styling','Hair Color & Highlights','Balayage / Ombré'] },
    { group: 'Hair Spa & Treatments', options: ['Head Spa & Massage','Keratin Treatment','Scalp Treatment'] },
    { group: 'Beauty', options: ['Facial & Skin Care','Manicure & Pedicure','Waxing'] }
];
const femaleServices = [
    { group: 'Hair', options: ['Hair Cut & Styling','Hair Color & Highlights','Balayage / Ombré'] },
    { group: 'Threading', options: ['Eyebrow Threading','Upper Lip Threading','Full Face Threading'] },
    { group: 'Hair Colour', options: ['Global Hair Color','Highlights','Balayage'] },
    { group: 'Spa', options: ['Head Spa & Massage','Body Massage','Aromatherapy'] },
    { group: 'Chemical Treatments', options: ['Keratin Treatment','Smoothening','Perming'] },
    { group: 'Waxing', options: ['Full Body Waxing','Arms & Legs Waxing','Underarms Waxing','Bikini Waxing'] },
    { group: 'Beauty', options: ['Facials & Skin Care','Manicure & Pedicure','Nail Art & Extensions'] },
    { group: 'Makeup & Packages', options: ['Party Makeup','Bridal Package','HD Airbrush Makeup'] }
];

function updateServices() {
    const gender = document.getElementById('b-gender').value;
    const serviceSelect = document.getElementById('b-service');
    serviceSelect.innerHTML = '';
    if (!gender) {
        const opt = document.createElement('option');
        opt.value = ''; opt.disabled = true; opt.selected = true; opt.textContent = 'Select gender first';
        serviceSelect.appendChild(opt);
        return;
    }
    const optDefault = document.createElement('option');
    optDefault.value = ''; optDefault.disabled = true; optDefault.selected = true; optDefault.textContent = 'Select a service';
    serviceSelect.appendChild(optDefault);
    const services = gender === 'Male' ? maleServices : femaleServices;
    services.forEach(cat => {
        const og = document.createElement('optgroup');
        og.label = cat.group;
        cat.options.forEach(svc => {
            const o = document.createElement('option');
            o.value = svc;
            o.textContent = svc;
            og.appendChild(o);
        });
        serviceSelect.appendChild(og);
    });
}

/* ── INDIAN PHONE VALIDATION ── */
function validateIndianPhone(phone) {
    const cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
    if (/^91[6-9][0-9]{9}$/.test(cleaned)) return cleaned;
    if (/^0[6-9][0-9]{9}$/.test(cleaned)) return '91' + cleaned.substring(1);
    if (/^[6-9][0-9]{9}$/.test(cleaned)) return '91' + cleaned;
    return null;
}

/* ── BOOKING → WHATSAPP (updated message template) ── */
function submitBooking(e) {
    e.preventDefault();
    const nameEl = document.getElementById('b-name');
    const genderEl = document.getElementById('b-gender');
    const phoneEl = document.getElementById('b-phone');
    const addressEl = document.getElementById('b-address');
    const serviceEl = document.getElementById('b-service');
    const dateEl = document.getElementById('b-date');
    const timeEl = document.getElementById('b-time');
    const noteEl = document.getElementById('b-note');

    document.querySelectorAll('.fc.error').forEach(el => el.classList.remove('error'));

    let hasError = false;
    const name = nameEl.value.trim();
    if (!name || name.length < 2) { nameEl.classList.add('error'); hasError = true; }
    const gender = genderEl.value;
    if (!gender) { genderEl.classList.add('error'); hasError = true; }
    const phoneRaw = phoneEl.value.trim();
    const validPhone = validateIndianPhone(phoneRaw);
    if (!validPhone) { phoneEl.classList.add('error'); hasError = true; }
    const address = addressEl.value.trim();
    if (!address || address.length < 3) { addressEl.classList.add('error'); hasError = true; }
    const service = serviceEl.value;
    if (!service || service === 'Select gender first') { serviceEl.classList.add('error'); hasError = true; }
    const date = dateEl.value;
    if (!date) { dateEl.classList.add('error'); hasError = true; }
    const time = timeEl.value;
    if (!time) { timeEl.classList.add('error'); hasError = true; }

    if (hasError) {
        const firstError = document.querySelector('.fc.error');
        if (firstError) { firstError.scrollIntoView({ behavior: 'smooth', block: 'center' }); firstError.focus(); }
        return;
    }

    const displayPhone = validPhone.startsWith('91') ? validPhone.substring(2) : validPhone;
    const mobileStr = '+91 ' + displayPhone;

    // New appointment message format
    const msg = `✨ *Appointment Request*

Hello Infinity Unisex Salon Team,

I hope you're doing well.

I would like to schedule an appointment. Here are my details:

👤 Name: ${name}
📞 Mobile: ${mobileStr}
🚻 Gender: ${gender}
📍 Address: ${address}
💇 Service: ${service}
📅 Preferred Date: ${date}
🕐 Preferred Time: ${time}

Please let me know if the requested slot is available. If not, kindly suggest the nearest available time.

Looking forward to your confirmation.

Thank you! 🌸`;

    window.open(`https://wa.me/918087695569?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ── SET MIN DATE ON DATE INPUT ── */
const dateInput = document.getElementById('b-date');
if (dateInput) {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    dateInput.min = today.toISOString().split('T')[0];
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 60);
    dateInput.max = maxDate.toISOString().split('T')[0];
}

/* ── COUNTER ANIMATION (hero stats) ── */
function animateCount(el, target, suffix) {
    let start = 0;
    const step = target / 50;
    const timer = setInterval(() => {
        start = Math.min(start + step, target);
        el.textContent = Math.floor(start) + suffix;
        if (start >= target) clearInterval(timer);
    }, 30);
}
setTimeout(() => {
    document.querySelectorAll('.h-stat-n').forEach(el => {
        const txt = el.textContent;
        const num = parseInt(txt);
        const suf = txt.replace(/[0-9]/g, '');
        animateCount(el, num, suf);
    });
}, 2500);

/* ── SMOOTH PARALLAX ON HERO IMAGE ── */
const heroImgEl = document.querySelector('.hero-img-wrap img');
if (heroImgEl) {
    window.addEventListener('scroll', () => {
        heroImgEl.style.transform = `translateY(${window.scrollY * 0.08}px)`;
    }, { passive: true });
}

/* ── ACTIVE NAV LINK HIGHLIGHTING ── */
const sections = document.querySelectorAll('section[id], header[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(a => {
                a.style.color = a.getAttribute('href') === '#' + id ? 'var(--gold)' : '';
            });
        }
    });
}, { rootMargin: '-40% 0px -40% 0px' });
sections.forEach(s => sectionObs.observe(s));

/* ── SAFE AREA SUPPORT ── */
if (CSS.supports('padding-bottom: env(safe-area-inset-bottom)')) {
    document.documentElement.style.setProperty('--safe-bottom', 'env(safe-area-inset-bottom)');
    document.documentElement.style.setProperty('--safe-top', 'env(safe-area-inset-top)');
    document.documentElement.style.setProperty('--safe-left', 'env(safe-area-inset-left)');
    document.documentElement.style.setProperty('--safe-right', 'env(safe-area-inset-right)');
}

/* ── FLOATING BUTTON TOUCH HANDLING — prevent accidental activation while scrolling ── */
(function() {
    const floatButtons = document.querySelectorAll('.wa-btn');
    if (!floatButtons.length) return;

    floatButtons.forEach(btn => {
        let touchStartX = 0, touchStartY = 0, touchMoved = false;

        btn.addEventListener('touchstart', (e) => {
            touchMoved = false;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        btn.addEventListener('touchmove', (e) => {
            if (!touchMoved) {
                const dx = Math.abs(e.touches[0].clientX - touchStartX);
                const dy = Math.abs(e.touches[0].clientY - touchStartY);
                if (dx > 5 || dy > 5) {
                    touchMoved = true;
                }
            }
        }, { passive: true });

        // Intercept click event to prevent execution if the touch moved
        btn.addEventListener('click', (e) => {
            if (touchMoved) {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                // Optionally blur the element to remove any focus ring
                btn.blur();
            }
            // Reset for next interaction
            touchMoved = false;
        }, { capture: true });
    });
})();