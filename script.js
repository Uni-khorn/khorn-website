document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();
    
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav ul');
    
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            nav.classList.remove('active');
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Animate skill bars on scroll
    const skillBars = document.querySelectorAll('.skill-level');
    
    function animateSkillBars() {
        skillBars.forEach(bar => {
            const level = bar.getAttribute('data-level');
            bar.style.width = level + '%';
        });
    }
    
    // Only animate when skills section is in view
    const skillsSection = document.querySelector('.skills');
    const observer = new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting) {
            animateSkillBars();
            observer.unobserve(skillsSection);
        }
    }, { threshold: 0.5 });
    
    observer.observe(skillsSection);
    
    // Project filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Here you would typically send the form data to a server
            // For this example, we'll just show an alert
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });
    }
});
// Add these to your existing script.js

// Loading animation
window.addEventListener('load', function() {
    const loader = document.querySelector('.loader');
    loader.classList.add('fade-out');
});

// Dark/light mode toggle
const themeToggle = document.createElement('button');
themeToggle.className = 'theme-toggle';
themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
document.querySelector('header .container').appendChild(themeToggle);

themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// Back to top button
const backToTop = document.createElement('div');
backToTop.className = 'back-to-top';
backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
document.body.appendChild(backToTop);

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
});

backToTop.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Updated contact section with new social buttons
const contactInfo = document.querySelector('.contact-info');
const socialLinksDiv = document.querySelector('.social-links');

// Add these social buttons (replace # with actual links)
const facebookBtn = document.createElement('a');
facebookBtn.href = 'https://facebook.com/khorn.javier';
facebookBtn.className = 'social-btn facebook';
facebookBtn.target = '_blank';
facebookBtn.innerHTML = '<i class="fab fa-facebook-f"></i> Facebook';

const telegramBtn = document.createElement('a');
telegramBtn.href = 'https://t.me/Uni_KhoRn';
telegramBtn.className = 'social-btn telegram';
telegramBtn.target = '_blank';
telegramBtn.innerHTML = '<i class="fab fa-telegram-plane"></i> Telegram';

const youtubeBtn = document.createElement('a');
youtubeBtn.href = 'https://youtube.com/@supergonzy-c1p?si=YnlfOFy9mTEFtmyh';
youtubeBtn.className = 'social-btn youtube';
youtubeBtn.target = '_blank';
youtubeBtn.innerHTML = '<i class="fab fa-youtube"></i> YouTube';

// Insert before existing social links
contactInfo.insertBefore(facebookBtn, socialLinksDiv);
contactInfo.insertBefore(telegramBtn, socialLinksDiv);
contactInfo.insertBefore(youtubeBtn, socialLinksDiv);

// Enhanced form validation
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        if (!email.includes('@') || !email.includes('.')) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Show success message with animation
        const successMsg = document.createElement('div');
        successMsg.className = 'animate__animated animate__fadeInUp';
        successMsg.style.position = 'fixed';
        successMsg.style.bottom = '20px';
        successMsg.style.right = '20px';
        successMsg.style.padding = '15px 25px';
        successMsg.style.background = 'var(--gradient-primary)';
        successMsg.style.color = 'white';
        successMsg.style.borderRadius = '5px';
        successMsg.style.zIndex = '1000';
        successMsg.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
        successMsg.textContent = 'Message sent successfully!';
        
        document.body.appendChild(successMsg);
        this.reset();
        
        setTimeout(() => {
            successMsg.classList.add('animate__fadeOutDown');
            setTimeout(() => {
                successMsg.remove();
            }, 500);
        }, 3000);
    });
}