document.addEventListener("DOMContentLoaded", () => {
    // Determine which page if necessary to set properties.
    const path = window.location.pathname;
    if (path.includes("archive.html")) {
        document.body.setAttribute('data-page', 'archive');
    }

    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px', // Trigger exactly when element enters viewport
        threshold: 0.1 // 10% of the element should be visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add visible class to trigger transition
                entry.target.classList.add('visible');
                // Unobserve after animating once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate using specific existing classes
    const elementsToAnimate = document.querySelectorAll(
        '.service-card, .blog-card, .authoritative-intro, .contact-section, .post-body-prose p, .post-body-prose h2, .post-body-prose h3, .post-body-prose blockquote, .sidebar-widget'
    );
    
    // Initializing animation classes
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in-up');
        observer.observe(el);
    });

    // Contact form AJAX handling for premium fluid UX
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitButton = contactForm.querySelector('.submit-button');
            const originalButtonText = submitButton.textContent;
            submitButton.textContent = 'Authenticating...'; // Antigravity flair
            submitButton.disabled = true;
            
            const formData = new FormData(contactForm);
            const responseDiv = document.getElementById('form-response');
            
            // Hide previous messages
            responseDiv.style.display = 'none';

            fetch('contact.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                responseDiv.style.display = 'block';
                if (data.status === 'success') {
                    // Success style
                    responseDiv.style.backgroundColor = 'rgba(64, 145, 108, 0.1)';
                    responseDiv.style.color = 'var(--forest-green)';
                    responseDiv.style.border = '1px solid var(--forest-green)';
                    responseDiv.textContent = data.message;
                    contactForm.reset();
                } else {
                    // Error style
                    responseDiv.style.backgroundColor = 'rgba(230, 57, 70, 0.1)';
                    responseDiv.style.color = '#e63946';
                    responseDiv.style.border = '1px solid #e63946';
                    responseDiv.textContent = data.message || 'Something went wrong.';
                }
            })
            .catch(error => {
                responseDiv.style.display = 'block';
                responseDiv.style.backgroundColor = 'rgba(230, 57, 70, 0.1)';
                responseDiv.style.color = '#e63946';
                responseDiv.style.border = '1px solid #e63946';
                responseDiv.textContent = 'An error occurred connecting to the server. Please check your connection and try again.';
            })
            .finally(() => {
                submitButton.textContent = originalButtonText;
                submitButton.disabled = false;
            });
        });
    }
});
