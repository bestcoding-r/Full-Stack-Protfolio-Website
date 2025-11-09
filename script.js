// Mobile Navigation
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');

        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') ? 
                '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // GSAP Animations
        function initAnimations() {
            gsap.registerPlugin(ScrollTrigger);

            // Hero section animation
            gsap.from('.hero-content h1', {
                duration: 1,
                y: 50,
                opacity: 0,
                ease: 'power3.out'
            });

            gsap.from('.hero-content p', {
                duration: 1,
                y: 50,
                opacity: 0,
                delay: 0.3,
                ease: 'power3.out'
            });

            gsap.from('.cta-button', {
                duration: 1,
                y: 50,
                opacity: 0,
                delay: 0.6,
                ease: 'power3.out'
            });

            gsap.from('.social-links a', {
                duration: 1,
                y: 50,
                opacity: 0,
                delay: 0.9,
                stagger: 0.1,
                ease: 'power3.out'
            });

            gsap.from('.stat-item', {
                duration: 1,
                y: 50,
                opacity: 0,
                delay: 1.2,
                stagger: 0.1,
                ease: 'power3.out'
            });

            // Section animations
            gsap.utils.toArray('section').forEach(section => {
                if (section.id !== 'hero') {
                    gsap.from(section, {
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        },
                        y: 50,
                        opacity: 0,
                        duration: 1,
                        ease: 'power3.out'
                    });
                }
            });

            // Skill cards animation
            gsap.utils.toArray('.skill-card').forEach((card, i) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: 'power3.out'
                });
            });

            // Project cards animation
            gsap.utils.toArray('.project-card').forEach((card, i) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: 'power3.out'
                });
            });

            // Testimonial cards animation
            gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    },
                    x: i % 2 === 0 ? -50 : 50,
                    opacity: 0,
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: 'power3.out'
                });
            });
        }

        // Create floating elements
        function createFloatingElements() {
            const colors = ['rgba(0, 168, 255, 0.1)', 'rgba(0, 168, 255, 0.07)', 'rgba(0, 168, 255, 0.05)'];
            
            for (let i = 0; i < 10; i++) {
                const element = document.createElement('div');
                element.classList.add('floating-element');
                
                // Random properties
                const size = Math.random() * 200 + 50;
                const posX = Math.random() * window.innerWidth;
                const posY = Math.random() * window.innerHeight;
                const color = colors[Math.floor(Math.random() * colors.length)];
                const blur = Math.random() * 10 + 5;
                const duration = Math.random() * 20 + 10;
                const delay = Math.random() * 5;
                
                // Apply styles
                element.style.width = `${size}px`;
                element.style.height = `${size}px`;
                element.style.left = `${posX}px`;
                element.style.top = `${posY}px`;
                element.style.background = color;
                element.style.backdropFilter = `blur(${blur}px)`;
                element.style.webkitBackdropFilter = `blur(${blur}px)`;
                
                // Add to body
                document.body.appendChild(element);
                
                // Animate with GSAP
                gsap.to(element, {
                    x: `+=${(Math.random() - 0.5) * 100}`,
                    y: `+=${(Math.random() - 0.5) * 100}`,
                    duration: duration,
                    delay: delay,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                });
            }
        }

        // Animate progress bars on scroll
        function animateProgressBars() {
            const progressBars = document.querySelectorAll('.progress-fill');
            
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                
                ScrollTrigger.create({
                    trigger: bar,
                    start: 'top 80%',
                    onEnter: () => {
                        gsap.to(bar, {
                            width: width,
                            duration: 1.5,
                            ease: 'power3.out'
                        });
                    }
                });
            });
        }

        // Contact Form Submission
        const contactForm = document.querySelector('.contact-form form');
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Disable submit button and show loading state
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.innerHTML;
            submitButton.disabled = true;
            submitButton.innerHTML = 'Sending...';
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            try {
                const response = await fetch('http://localhost:5000/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.message || 'Failed to send message');
                }

                const result = await response.json();
                alert('Message sent successfully!');
                contactForm.reset();
            } catch (error) {
                console.error('Error details:', error);
                alert(`Error sending message: ${error.message || 'Network error - please check if the backend server is running'}`);
            } finally {
                // Re-enable submit button and restore text
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;
            }
        });

        // Initialize everything when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            initAnimations();
            createFloatingElements();
            animateProgressBars();
        });

        // Added: make CTA "active" handling preserve persistent active CTAs (aria-pressed="true")
        (function() {
	const CTAs = Array.from(document.querySelectorAll('.cta-button'));

	if (!CTAs.length) return;

	// Helpers
	const isPersistent = el => el.getAttribute('aria-pressed') === 'true' || el.hasAttribute('data-persistent');
	const addActive = el => el.classList.add('active');
	const removeActive = el => {
		if (isPersistent(el)) return; // don't remove persistent active CTAs
		el.classList.remove('active');
	};

	CTAs.forEach(btn => {
		// Mouse interactions
		btn.addEventListener('mousedown', () => addActive(btn));
		document.addEventListener('mouseup', () => removeActive(btn));

		// Touch interactions
		btn.addEventListener('touchstart', () => addActive(btn), {passive: true});
		btn.addEventListener('touchend', () => removeActive(btn));

		// Keyboard interactions: Space / Enter should show active while pressed
		btn.addEventListener('keydown', (e) => {
			if (e.code === 'Space' || e.code === 'Enter') {
				addActive(btn);
			}
		});
		btn.addEventListener('keyup', (e) => {
			if (e.code === 'Space' || e.code === 'Enter') {
				// small timeout to ensure visible feedback
				setTimeout(() => removeActive(btn), 60);
			}
		});

		// Cleanup on pointer leave / blur
		btn.addEventListener('mouseleave', () => removeActive(btn));
		btn.addEventListener('blur', () => removeActive(btn));
	});
})();