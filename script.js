 // DOM Elements
        const themeSwitch = document.getElementById('theme-switch');
        const navbar = document.getElementById('navbar');
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');
        const scrollToTopBtn = document.getElementById('scrollToTop');
        const newsletterForm = document.getElementById('newsletter-form');
        const newsletterEmail = document.getElementById('newsletter-email');
        const newsletterMessage = document.getElementById('newsletter-message');
        const contactForm = document.getElementById('contact-form');
        const contactMessage = document.getElementById('contact-message');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const messageError = document.getElementById('message-error');
        const successModal = document.getElementById('successModal');
        const closeModal = document.querySelector('.close-modal');
        const modalCloseBtn = document.getElementById('modal-close');
        const modalMessage = document.getElementById('modal-message');
        const particlesContainer = document.getElementById('particles');
        const statNumbers = document.querySelectorAll('.stat-number');

        // Theme Switching
        function setTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
        }

        function toggleTheme() {
            if (themeSwitch.checked) {
                setTheme('dark');
            } else {
                setTheme('light');
            }
        }

        // Initialize theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
            themeSwitch.checked = savedTheme === 'dark';
        }

        themeSwitch.addEventListener('change', toggleTheme);

        // Create floating particles
        function createParticles() {
            const particlesCount = 15;
            
            for (let i = 0; i < particlesCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                const size = Math.random() * 20 + 5;
                const posX = Math.random() * 100;
                const posY = Math.random() * 100;
                const delay = Math.random() * 15;
                const duration = Math.random() * 10 + 15;
                
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${posX}%`;
                particle.style.top = `${posY}%`;
                particle.style.animationDelay = `${delay}s`;
                particle.style.animationDuration = `${duration}s`;
                
                particlesContainer.appendChild(particle);
            }
        }

        // Mobile Menu Toggle
        function toggleMenu() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        }

        hamburger.addEventListener('click', toggleMenu);

        // Close mobile menu when clicking on a nav link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Sticky Navigation
        function handleScroll() {
            // Sticky navbar
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Scroll to top button
            if (window.scrollY > 500) {
                scrollToTopBtn.classList.add('active');
            } else {
                scrollToTopBtn.classList.remove('active');
            }
            
            // Animate sections on scroll
            const sections = document.querySelectorAll('.fade-in-up');
            sections.forEach(section => {
                const sectionTop = section.getBoundingClientRect().top;
                const triggerPoint = window.innerHeight * 0.85;
                
                if (sectionTop < triggerPoint) {
                    section.classList.add('visible');
                }
            });

            // Animate stats counter
            animateStats();
        }

        window.addEventListener('scroll', handleScroll);

        // Scroll to top functionality
        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        scrollToTopBtn.addEventListener('click', scrollToTop);

        // Smooth scrolling for navigation links
        function smoothScroll(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            const navHeight = navbar.offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }

        navLinks.forEach(link => {
            link.addEventListener('click', smoothScroll);
        });

        // Form Validation
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        function validateName(name) {
            return name.trim().length >= 2;
        }

        function validateMessage(message) {
            return message.trim().length >= 10;
        }

        // Newsletter Form Submission
        function handleNewsletterSubmit(e) {
            e.preventDefault();
            const email = newsletterEmail.value.trim();
            
            if (!validateEmail(email)) {
                newsletterMessage.textContent = 'Please enter a valid email address.';
                newsletterMessage.classList.add('error');
                newsletterMessage.style.display = 'block';
                return;
            }
            
            // Simulate successful submission
            newsletterMessage.textContent = 'Thank you for subscribing!';
            newsletterMessage.classList.remove('error');
            newsletterMessage.classList.add('success');
            newsletterMessage.style.display = 'block';
            newsletterForm.reset();
            
            // Hide message after 3 seconds
            setTimeout(() => {
                newsletterMessage.style.display = 'none';
            }, 3000);
        }

        newsletterForm.addEventListener('submit', handleNewsletterSubmit);

        // Contact Form Validation and Submission
        function showError(element, message) {
            element.textContent = message;
            element.style.display = 'block';
        }

        function hideError(element) {
            element.style.display = 'none';
        }

        function handleContactSubmit(e) {
            e.preventDefault();
            let isValid = true;
            
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();
            
            // Validate name
            if (!validateName(name)) {
                showError(nameError, 'Name must be at least 2 characters long.');
                isValid = false;
            } else {
                hideError(nameError);
            }
            
            // Validate email
            if (!validateEmail(email)) {
                showError(emailError, 'Please enter a valid email address.');
                isValid = false;
            } else {
                hideError(emailError);
            }
            
            // Validate message
            if (!validateMessage(message)) {
                showError(messageError, 'Message must be at least 10 characters long.');
                isValid = false;
            } else {
                hideError(messageError);
            }
            
            if (!isValid) return;
            
            // Simulate successful form submission
            modalMessage.textContent = 'Your message has been sent successfully. We will get back to you soon!';
            successModal.classList.add('active');
            contactForm.reset();
        }

        contactForm.addEventListener('submit', handleContactSubmit);

        // Modal functionality
        function closeSuccessModal() {
            successModal.classList.remove('active');
        }

        closeModal.addEventListener('click', closeSuccessModal);
        modalCloseBtn.addEventListener('click', closeSuccessModal);

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === successModal) {
                closeSuccessModal();
            }
        });

        // Animate stats counter
        function animateStats() {
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'));
                const count = parseInt(stat.innerText);
                const increment = Math.ceil(target / 100);
                
                if (count < target && isElementInViewport(stat)) {
                    stat.innerText = count + increment;
                    setTimeout(() => animateStats(), 20);
                } else {
                    stat.innerText = target;
                }
            });
        }

        function isElementInViewport(el) {
            const rect = el.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }

        // Initialize animations on page load
        document.addEventListener('DOMContentLoaded', () => {
            // Create particles
            createParticles();
            
            // Add visible class to elements in viewport on load
            handleScroll();
            
            // Add animation delay to feature cards
            const featureCards = document.querySelectorAll('.feature-card');
            featureCards.forEach((card, index) => {
                card.style.animationDelay = `${index * 0.1}s`;
            });
            
            // Add animation delay to testimonial cards
            const testimonialCards = document.querySelectorAll('.testimonial-card');
            testimonialCards.forEach((card, index) => {
                card.style.animationDelay = `${index * 0.2}s`;
            });
            
            // Add animation delay to pricing cards
            const pricingCards = document.querySelectorAll('.pricing-card');
            pricingCards.forEach((card, index) => {
                card.style.animationDelay = `${index * 0.1}s`;
            });

            // Add animation delay to team members
            const teamMembers = document.querySelectorAll('.team-member');
            teamMembers.forEach((member, index) => {
                member.style.animationDelay = `${index * 0.2}s`;
            });

            // Add animation delay to stats
            const stats = document.querySelectorAll('.stat-item');
            stats.forEach((stat, index) => {
                stat.style.animationDelay = `${index * 0.2}s`;
            });
        });