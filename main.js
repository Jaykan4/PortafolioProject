// Hamburger menu toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-item a');

    if (hamburgerMenu && navList) {
        hamburgerMenu.addEventListener('click', function() {
            const isExpanded = hamburgerMenu.getAttribute('aria-expanded') === 'true';
            
            // Toggle aria-expanded attribute
            hamburgerMenu.setAttribute('aria-expanded', !isExpanded);
            
            // Toggle active class on nav list
            navList.classList.toggle('active');
        });

        // Close menu when a link is clicked (for better UX on mobile)
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburgerMenu.setAttribute('aria-expanded', 'false');
                navList.classList.remove('active');
            });
        });

        // Close menu when clicking outside (optional enhancement)
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navList.contains(event.target);
            const isClickOnHamburger = hamburgerMenu.contains(event.target);
            const isNavActive = navList.classList.contains('active');

            if (isNavActive && !isClickInsideNav && !isClickOnHamburger) {
                hamburgerMenu.setAttribute('aria-expanded', 'false');
                navList.classList.remove('active');
            }
        });
    }

    // Lightbox functionality for projects
    const projectItems = document.querySelectorAll('.project-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (lightbox && lightboxTitle && lightboxDescription) {
        // Open lightbox when project is clicked
        projectItems.forEach(project => {
            project.addEventListener('click', function() {
                const title = project.querySelector('h3').textContent;
                const description = project.querySelector('p').textContent;
                
                lightboxTitle.textContent = title;
                lightboxDescription.textContent = description;
                
                lightbox.classList.add('active');
                lightbox.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            });
        });

        // Close lightbox functions
        function closeLightbox() {
            lightbox.classList.remove('active');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; // Restore scrolling
        }

        // Close on close button click
        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        // Close on background click
        lightbox.addEventListener('click', function(event) {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    // Form validation functionality
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    // Validation functions
    function validateName(name) {
        const trimmedName = name.trim();
        if (trimmedName.length === 0) {
            return 'Name is required';
        }
        if (trimmedName.length < 2) {
            return 'Name must be at least 2 characters long';
        }
        if (!/^[a-zA-Z\s'-]+$/.test(trimmedName)) {
            return 'Name can only contain letters, spaces, hyphens, and apostrophes';
        }
        return '';
    }

    function validateEmail(email) {
        const trimmedEmail = email.trim();
        if (trimmedEmail.length === 0) {
            return 'Email is required';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            return 'Please enter a valid email address (e.g., example@email.com)';
        }
        return '';
    }

    function validateMessage(message) {
        const trimmedMessage = message.trim();
        if (trimmedMessage.length === 0) {
            return 'Message is required';
        }
        if (trimmedMessage.length < 10) {
            return 'Message must be at least 10 characters long';
        }
        if (trimmedMessage.length > 1000) {
            return 'Message must be less than 1000 characters';
        }
        return '';
    }

    // Function to update field validation state
    function updateFieldValidation(field, errorElement, errorMessage) {
        if (errorMessage) {
            field.classList.remove('valid');
            field.classList.add('invalid');
            errorElement.textContent = errorMessage;
            errorElement.setAttribute('aria-live', 'polite');
        } else {
            field.classList.remove('invalid');
            field.classList.add('valid');
            errorElement.textContent = '';
        }
    }

    // Real-time validation on input
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            const error = validateName(nameInput.value);
            updateFieldValidation(nameInput, nameError, error);
        });

        nameInput.addEventListener('input', function() {
            // Clear error on input if field becomes valid
            if (nameInput.classList.contains('invalid')) {
                const error = validateName(nameInput.value);
                if (!error) {
                    updateFieldValidation(nameInput, nameError, '');
                }
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const error = validateEmail(emailInput.value);
            updateFieldValidation(emailInput, emailError, error);
        });

        emailInput.addEventListener('input', function() {
            // Clear error on input if field becomes valid
            if (emailInput.classList.contains('invalid')) {
                const error = validateEmail(emailInput.value);
                if (!error) {
                    updateFieldValidation(emailInput, emailError, '');
                }
            }
        });
    }

    if (messageInput) {
        messageInput.addEventListener('blur', function() {
            const error = validateMessage(messageInput.value);
            updateFieldValidation(messageInput, messageError, error);
        });

        messageInput.addEventListener('input', function() {
            // Clear error on input if field becomes valid
            if (messageInput.classList.contains('invalid')) {
                const error = validateMessage(messageInput.value);
                if (!error) {
                    updateFieldValidation(messageInput, messageError, '');
                }
            }
        });
    }

    // Form submission validation
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            // Validate all fields
            const nameErrorMsg = validateName(nameInput.value);
            const emailErrorMsg = validateEmail(emailInput.value);
            const messageErrorMsg = validateMessage(messageInput.value);

            // Update all field states
            updateFieldValidation(nameInput, nameError, nameErrorMsg);
            updateFieldValidation(emailInput, emailError, emailErrorMsg);
            updateFieldValidation(messageInput, messageError, messageErrorMsg);

            // Check if form is valid
            if (!nameErrorMsg && !emailErrorMsg && !messageErrorMsg) {
                // Form is valid - you can submit it here
                // For now, we'll just show an alert (you can replace this with actual submission)
                alert('Form submitted successfully! (This is a demo - form data would be sent to server)');
                
                // Optional: Reset form after successful submission
                contactForm.reset();
                nameInput.classList.remove('valid', 'invalid');
                emailInput.classList.remove('valid', 'invalid');
                messageInput.classList.remove('valid', 'invalid');
                nameError.textContent = '';
                emailError.textContent = '';
                messageError.textContent = '';
            } else {
                // Focus on first invalid field
                if (nameErrorMsg) {
                    nameInput.focus();
                } else if (emailErrorMsg) {
                    emailInput.focus();
                } else if (messageErrorMsg) {
                    messageInput.focus();
                }
            }
        });
    }
});

