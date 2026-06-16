document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({
        duration: 800,
        offset: 100,
        once: true
    });

    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navClose = document.querySelector('.nav-close');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.add('active');
        });
    }

    if (navClose && navLinks) {
        navClose.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    }

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form Submission — Send to WhatsApp
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = contactForm.querySelector('input[type="text"]').value.trim();
            const phone = contactForm.querySelector('input[type="tel"]').value.trim();
            const service = contactForm.querySelector('select').value;
            const desc = contactForm.querySelector('textarea').value.trim();
            
            // Build WhatsApp message
            const message = encodeURIComponent(
                `🔹 *اسمي:* ${name}\n` +
                `📞 *رقمي:* ${phone}\n` +
                `📌 *الخدمة:* ${service}\n` +
                `📝 *الوصف:* ${desc}`
            );
            
            // Open WhatsApp (direct navigation to avoid popup blocker)
            const whatsappUrl = `https://wa.me/966546002389?text=${message}`;
            window.location.href = whatsappUrl;
            
            contactForm.reset();
        });
    }

    // Testimonials Slider
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 1;

    function updateSlider(index) {
        testimonials.forEach((card, i) => {
            card.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        // Scroll the slider to the active card
        const slider = document.querySelector('.testimonials-slider');
        if (slider && testimonials[index]) {
            const cardWidth = testimonials[index].offsetWidth + 30; // card + gap
            slider.scrollTo({
                left: -(index * cardWidth), // Negative because of RTL
                behavior: 'smooth'
            });
        }
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            currentSlide = i;
            updateSlider(currentSlide);
        });
    });

    // Optional: Auto-slide
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonials.length;
        updateSlider(currentSlide);
    }, 5000);
});
