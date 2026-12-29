
// Reset all product cards to first image on load — runs after full page render
function initCarousels() {
    document.querySelectorAll('.product-card').forEach(card => {
        const images = card.querySelectorAll('.product-img');
        const dots = card.querySelectorAll('.dot');
        images.forEach(img => img.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        if (images[0]) images[0].classList.add('active');
        if (dots[0]) dots[0].classList.add('active');
    });
}
document.addEventListener('DOMContentLoaded', initCarousels);
window.addEventListener('load', initCarousels);
window.addEventListener('pageshow', initCarousels);
// Scroll to products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Hamburger menu
function toggleMenu() {
    const menu = document.getElementById('navMenu');
    const burger = document.getElementById('hamburger');
    menu.classList.toggle('open');
    burger.classList.toggle('open');
}

function closeMenu() {
    const menu = document.getElementById('navMenu');
    const burger = document.getElementById('hamburger');
    menu.classList.remove('open');
    burger.classList.remove('open');
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 20);
    }
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, i * 80);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Product image carousel
function showImage(dot, index) {
    const card = dot.closest('.product-card');
    const images = card.querySelectorAll('.product-img');
    const dots = card.querySelectorAll('.dot');
    images.forEach(img => img.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    images[index].classList.add('active');
    dot.classList.add('active');
}

// Smooth anchor scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Contact form
function submitForm(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const subject = `Contact Form: ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\nPlease add me to your email list for updates and promotions.`;
    window.location.href = `mailto:info@ogblend.store?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
