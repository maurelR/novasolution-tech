// Script pour les fonctionnalités basiques
document.addEventListener('DOMContentLoaded', function() {
    // Mettre à jour l'année courante dans le footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Ajouter des animations au défilement
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const elementsToAnimate = document.querySelectorAll('.service-card, .service-detail-card, .contact-card');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
});

// Fonction pour scroller vers la section contact
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth'
    });
}

// Gestion du bouton CTA
document.querySelector('.cta-button')?.addEventListener('click', scrollToContact);