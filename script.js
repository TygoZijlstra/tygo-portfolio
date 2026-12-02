document.addEventListener('DOMContentLoaded', function() {
    initSmoothScrolling();
    initEmailCopy();
    initScrollAnimations();
});

function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initEmailCopy() {
    const emailCopyBtn = document.getElementById('email-copy');
    const emailNotification = document.getElementById('email-notification');
    
    if (emailCopyBtn && emailNotification) {
        emailCopyBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const email = this.getAttribute('data-email');
            
            navigator.clipboard.writeText(email).then(function() {
                showEmailNotification();
            }).catch(function() {
                const textArea = document.createElement('textarea');
                textArea.value = email;
                document.body.appendChild(textArea);
                textArea.select();
                textArea.setSelectionRange(0, 99999);
                document.execCommand('copy');
                document.body.removeChild(textArea);
                showEmailNotification();
            });
        });
    }
    
    function showEmailNotification() {
        emailNotification.classList.add('show');
        
        setTimeout(function() {
            emailNotification.classList.remove('show');
        }, 3000);
    }
}

function initScrollAnimations() {
    const scrollElements = document.querySelectorAll('section .anim');

    scrollElements.forEach(el => {
        el.style.animation = 'none';
        el.classList.add('anim-scroll');
        el.classList.remove('anim');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    document.querySelectorAll('.anim-scroll').forEach(el => {
        observer.observe(el);
    });
}

document.getElementById("year").textContent = new Date().getFullYear();