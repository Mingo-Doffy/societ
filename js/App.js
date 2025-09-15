// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Auto-rotate testimonials
let testimonialIndex = 0;
const testimonialInterval = setInterval(() => {
    const testimonials = document.querySelectorAll('#testimonialCarousel .carousel-item');
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    
    const bsCarousel = new bootstrap.Carousel('#testimonialCarousel');
    bsCarousel.to(testimonialIndex);
}, 5000);