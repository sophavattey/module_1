const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

let currentHeroSlide = 0;
const heroSlides = document.querySelectorAll('.hero-bg-slide');
const heroIndicators = document.querySelectorAll('.hero-indicator');

function showHeroSlide(index) {

    heroSlides.forEach(slide => slide.classList.remove('active'));
    heroIndicators.forEach(indicator => indicator.classList.remove('active'));

    heroSlides[index].classList.add('active');
    heroIndicators[index].classList.add('active');
}

function nextHeroSlide() {
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    showHeroSlide(currentHeroSlide);
}

let heroCarouselInterval = setInterval(nextHeroSlide, 5000);

heroIndicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentHeroSlide = index;
        showHeroSlide(currentHeroSlide);
        
        clearInterval(heroCarouselInterval);
        heroCarouselInterval = setInterval(nextHeroSlide, 5000);
    });
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

const navLinks = document.querySelectorAll('.nav-link, .mobile-link');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        }
    });
});

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Music Enthusiast",
        text: "Musi has completely changed how I discover music. The offline feature is a game-changer for my daily commute!",
        rating: 5
    },
    {
        name: "Michael Chen",
        role: "Podcast Listener",
        text: "Best streaming service I've ever used. No ads, crystal clear audio, and the family plan is incredibly affordable.",
        rating: 5
    },
    {
        name: "Emily Rodriguez",
        role: "Student",
        text: "The student discount is amazing! I get premium features at half the price. Perfect for my study sessions.",
        rating: 5
    }
];

let currentTestimonial = 0;

const testimonialText = document.getElementById('testimonial-text');
const testimonialName = document.getElementById('testimonial-name');
const testimonialRole = document.getElementById('testimonial-role');
const testimonialStars = document.getElementById('testimonial-stars');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const carouselDots = document.getElementById('carousel-dots');

function updateTestimonial() {
    const testimonial = testimonials[currentTestimonial];
    
    testimonialText.style.opacity = '0';
    testimonialName.style.opacity = '0';
    testimonialRole.style.opacity = '0';
    
    setTimeout(() => {
        testimonialText.textContent = `"${testimonial.text}"`;
        testimonialName.textContent = testimonial.name;
        testimonialRole.textContent = testimonial.role;
        
        testimonialStars.innerHTML = '';
        for (let i = 0; i < testimonial.rating; i++) {
            const star = document.createElement('span');
            star.className = 'star';
            star.textContent = '★';
            testimonialStars.appendChild(star);
        }
    
        testimonialText.style.opacity = '1';
        testimonialName.style.opacity = '1';
        testimonialRole.style.opacity = '1';

        updateDots();
    }, 300);
}

function updateDots() {
    const dots = carouselDots.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index === currentTestimonial) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    updateTestimonial();
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    updateTestimonial();
}

testimonialText.style.transition = 'opacity 0.3s ease';
testimonialName.style.transition = 'opacity 0.3s ease';
testimonialRole.style.transition = 'opacity 0.3s ease';

prevBtn.addEventListener('click', prevTestimonial);
nextBtn.addEventListener('click', nextTestimonial);
const dots = carouselDots.querySelectorAll('.dot');
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        updateTestimonial();
    });
});

let autoplayInterval = setInterval(nextTestimonial, 5000);

const testimonialCarousel = document.querySelector('.testimonial-carousel');
testimonialCarousel.addEventListener('mouseenter', () => {
    clearInterval(autoplayInterval);
});

testimonialCarousel.addEventListener('mouseleave', () => {
    autoplayInterval = setInterval(nextTestimonial, 5000);
});

const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-pricing, .btn-pricing-featured, .btn-signup');

buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    button.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.98)';
    });
    
    button.addEventListener('mouseup', function() {
        this.style.transform = 'scale(1.05)';
    });
});

document.addEventListener('DOMContentLoaded', () => {
    updateTestimonial();
    document.documentElement.style.scrollBehavior = 'smooth';
});