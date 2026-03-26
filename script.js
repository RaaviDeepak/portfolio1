// --- Set current year in footer ---
document.getElementById('year').textContent = new Date().getFullYear();

// --- Theme Toggle ---
const themeToggle = document.querySelector('.theme-toggle-fixed') || document.querySelector('.theme-toggle');
const themeIcon = themeToggle.querySelector('i');

if (localStorage.getItem('theme') === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    if (themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun');
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        if (document.documentElement.getAttribute('data-theme') === 'light') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }
    });
}

// --- Profile Photo Upload ---
const profileWrapper = document.getElementById('profile-upload-wrapper');
const profileInput = document.getElementById('profile-upload-input');
const profileImg = document.getElementById('profile-img');

if (profileImg) {
    const savedImg = localStorage.getItem('profileImage');
    if (savedImg) {
        profileImg.src = savedImg;
    }
}

if (profileWrapper && profileInput) {
    profileWrapper.addEventListener('click', () => {
        profileInput.click();
    });

    profileInput.addEventListener('change', function () {
        if (this.files && this.files[0]) {
            const reader = new FileReader();

            reader.onload = function (e) {
                profileImg.src = e.target.result;
                try {
                    localStorage.setItem('profileImage', e.target.result);
                } catch (err) {
                    console.log("Image too large to save to local storage.");
                }
            };

            reader.readAsDataURL(this.files[0]);
        }
    });
}

// --- Navbar Scroll Effect ---
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Mobile Navigation Toggle ---
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');

    // Toggle icon
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('nav-active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when link is clicked
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (navLinks.classList.contains('nav-active')) {
            navLinks.classList.remove('nav-active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// --- Active Link Highlighting on Scroll ---
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').substring(1) === current) {
            item.classList.add('active');
        }
    });
});

// --- Scroll Reveal Animations (Intersection Observer) ---
const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');

            // If the revealed element contains skill progress bars, animate them
            if (entry.target.classList.contains('creative-skill-card')) {
                const fill = entry.target.querySelector('.level-fill');
                if (fill) {
                    const width = fill.getAttribute('data-width');
                    fill.style.width = width;
                }
            }

            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    revealOnScroll.observe(el);
});

// --- Parallax Scrolling & Animated Background ---
let mouseX = 0.5;
let mouseY = 0.5;
let currentScroll = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
});

window.addEventListener('scroll', () => {
    currentScroll = window.scrollY;
});

function animateParallax() {
    const blobs = document.querySelectorAll('.gradient-blob');

    blobs.forEach((blob, index) => {
        const speed = (index + 1) * 20;
        const xOffset = (mouseX * speed) - (speed / 2);
        const yOffset = (mouseY * speed) - (speed / 2);

        // Add scroll parallax effect
        const scrollOffset = currentScroll * (index + 1) * 0.2;

        blob.style.transform = `translate(${xOffset}px, ${yOffset + scrollOffset}px)`;
    });

    // Hero Section Parallax
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && currentScroll < window.innerHeight) {
        heroContent.style.transform = `translateY(${currentScroll * 0.4}px)`;
        heroContent.style.opacity = 1 - (currentScroll / window.innerHeight) * 1.5;
    }

    requestAnimationFrame(animateParallax);
}

animateParallax();

// --- 3D Tilt Effect for Cards ---
const tiltCards = document.querySelectorAll('.glass-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', handleTilt);
    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', resetTilt);
});

function handleMouseEnter(e) {
    const card = this;
    card.style.transition = 'transform 0.1s ease-out, box-shadow 0.3s ease, border-color 0.3s ease';
}

function handleTilt(e) {
    const card = this;
    const cardRect = card.getBoundingClientRect();
    const cardWidth = cardRect.width;
    const cardHeight = cardRect.height;

    const centerX = cardRect.left + cardWidth / 2;
    const centerY = cardRect.top + cardHeight / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    // Max tilt = 10 degrees
    const tiltX = (mouseY / (cardHeight / 2)) * -10;
    const tiltY = (mouseX / (cardWidth / 2)) * 10;

    card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
}

function resetTilt(e) {
    const card = this;
    card.style.transition = 'transform 0.5s ease-out, box-shadow 0.3s ease, border-color 0.3s ease';
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
}

// --- Typewriter Effect ---
const typeData = [
    { id: 'type-greeting', text: 'Hello, world! I am' },
    { id: 'type-title', text: 'Raavi Deepak' },
    { id: 'type-subtitle-1', text: 'AI & ML Enthusiast ' },
    { id: 'type-sep-1', text: '| ' },
    { id: 'type-subtitle-2', text: 'Full-Stack Developer ' },
    { id: 'type-sep-2', text: '| ' },
    { id: 'type-subtitle-3', text: 'Problem Solver' }
];

let currentTypeIndex = 0;
let currentCharIndex = 0;

function typeSequence() {
    if (currentTypeIndex >= typeData.length) return;

    const currentObj = typeData[currentTypeIndex];
    const el = document.getElementById(currentObj.id);

    if (currentCharIndex === 0) {
        document.querySelectorAll('.typing-cursor').forEach(e => e.classList.remove('typing-cursor'));
        if (el) el.classList.add('typing-cursor');
    }

    if (currentCharIndex < currentObj.text.length) {
        if (el) el.innerHTML += currentObj.text.charAt(currentCharIndex);
        currentCharIndex++;
        let speed = 40; // typing speed
        setTimeout(typeSequence, speed);
    } else {
        currentTypeIndex++;
        currentCharIndex = 0;
        setTimeout(typeSequence, 200); // pause between sequences
    }
}

// Start typing sequence slightly after the page load so reveal animations have a moment to fire
window.addEventListener('load', () => {
    setTimeout(typeSequence, 600);
});
