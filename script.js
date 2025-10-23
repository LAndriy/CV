document.addEventListener('DOMContentLoaded', function() {
    // Make sure all sections are visible immediately
    document.querySelectorAll('section, .section').forEach(section => {
        section.style.opacity = '1';
        section.style.transform = 'none';
        section.style.transition = 'none';
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navToggle = document.querySelector('.nav-toggle');
                if (navToggle && navToggle.checked) {
                    navToggle.checked = false;
                }
            }
        });
    });

    // Back to top button
    const backToTopButton = document.querySelector('.back-to-top');
    
    // Add click event to scroll to top
    if (backToTopButton) {
        backToTopButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Show/hide back to top button on scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });
    }
    
    // Contact form submission with EmailJS
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Pokaż loader
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Wysyłanie...';
            
            // Wysyłka przez EmailJS
            emailjs.sendForm('service_fyxy095', 'template_ghsllkh', contactForm)
                .then(function(response) {
                    console.log('SUCCESS!', response.status, response.text);
                    // Sukces - wyświetl komunikat
                    showAlert('success', 'Dziękuję za wiadomość! Skontaktuję się z Tobą wkrótce.');
                    contactForm.reset();
                }, function(error) {
                    console.error('FAILED...', error);
                    // Błąd - wyświetl komunikat błędu
                    showAlert('error', 'Przepraszamy, wystąpił błąd podczas wysyłania wiadomości. Proszę spróbować ponownie później.');
                })
                .finally(() => {
                    // Przywróć przycisk do pierwotnego stanu
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                });
        });
    }
    
    // Funkcja do wyświetlania komunikatów
    function showAlert(type, message) {
        // Usuń istniejące komunikaty
        const existingAlert = document.querySelector('.form-alert');
        if (existingAlert) {
            existingAlert.remove();
        }
        
        // Utwórz nowy komunikat
        const alertDiv = document.createElement('div');
        alertDiv.className = `form-alert ${type}`;
        alertDiv.innerHTML = `
            <p>${message}</p>
            <span class="close-alert">&times;</span>
        `;
        
        // Dodaj komunikat przed formularzem
        contactForm.parentNode.insertBefore(alertDiv, contactForm);
        
        // Automatyczne ukrycie komunikatu po 5 sekundach
        setTimeout(() => {
            alertDiv.style.opacity = '0';
            setTimeout(() => alertDiv.remove(), 300);
        }, 5000);
        
        // Obsługa zamykania komunikatu
        const closeBtn = alertDiv.querySelector('.close-alert');
        closeBtn.addEventListener('click', () => {
            alertDiv.style.opacity = '0';
            setTimeout(() => alertDiv.remove(), 300);
        });
    }
    
    // Initialize animations
    animateElementsOnScroll();
    initProgressBars();
    animateProgressBars();
});

// Function to animate elements when they come into view
function animateElementsOnScroll() {
    const elements = document.querySelectorAll('.section, .timeline-item, .skill-category, .language-item, .interest');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Function to initialize progress bars
function initProgressBars() {
    const progressBars = document.querySelectorAll('.language-bar span');
    
    progressBars.forEach(bar => {
        // Store the target width in a data attribute if not already set
        if (!bar.hasAttribute('data-original-width')) {
            const width = bar.getAttribute('data-width') || '100%';
            bar.setAttribute('data-original-width', width);
            bar.style.width = '0';
        }
    });
}

// Function to animate progress bars
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.language-bar span');
    const windowHeight = window.innerHeight;
    
    progressBars.forEach(bar => {
        const barPosition = bar.getBoundingClientRect().top;
        const screenPosition = windowHeight * 0.8; // 80% from top of viewport
        
        if (barPosition < screenPosition) {
            const targetWidth = bar.getAttribute('data-original-width');
            if (bar.style.width !== targetWidth) {
                bar.style.transition = 'width 1.5s ease-in-out';
                bar.style.width = targetWidth;
            }
        }
    });
}

// Initialize and animate progress bars when the page loads
document.addEventListener('DOMContentLoaded', function() {
    initProgressBars();
    animateProgressBars();
});

// Animate progress bars on scroll
window.addEventListener('scroll', animateProgressBars);
window.addEventListener('resize', animateProgressBars);

// Ensure all content is visible on page load
document.addEventListener('DOMContentLoaded', function() {
    // Make sure all elements are visible
    const allElements = [
        ...document.querySelectorAll('.section'),
        ...document.querySelectorAll('.timeline-item'),
        ...document.querySelectorAll('.skill-category'),
        ...document.querySelectorAll('.language-item'),
        ...document.querySelectorAll('.interest')
    ];

    allElements.forEach(element => {
        element.style.opacity = '1';
        element.style.transform = 'none';
        element.style.transition = 'none';
    });
});

// Add active class to current section in navigation
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY + 100;
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('nav a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Add animation to skill bars when they come into view
const skillBars = document.querySelectorAll('.language-bar span');

const animateSkillBars = () => {
    skillBars.forEach(bar => {
        const barPosition = bar.parentElement.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (barPosition < screenPosition) {
            const width = bar.style.width;
            bar.style.width = '0';
            
            // Small delay to ensure the initial width is set to 0 before animating
            setTimeout(() => {
                bar.style.width = width;
                bar.style.transition = 'width 1.5s ease-in-out';
            }, 100);
        }
    });
};

// Run animation on page load and scroll
window.addEventListener('load', animateSkillBars);
window.addEventListener('scroll', animateSkillBars);
