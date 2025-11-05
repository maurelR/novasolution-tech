// Script SEO Optimisé pour NovaSolution
document.addEventListener('DOMContentLoaded', function() {
    // Mettre à jour l'année courante dans le footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Lazy loading des images
    const lazyImages = document.querySelectorAll('.service-icon');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    
    // Analytics tracking pour les interactions
    const trackEvent = (category, action, label) => {
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                'event_category': category,
                'event_label': label
            });
        }
    };
    
    // Tracking des clics sur les services
    document.querySelectorAll('.service-card, .service-detail-card').forEach(card => {
        card.addEventListener('click', function() {
            const serviceName = this.querySelector('h3').textContent;
            trackEvent('Services', 'Clic', serviceName);
        });
    });
    
    // Tracking du CTA
    document.querySelector('.cta-button').addEventListener('click', function() {
        trackEvent('CTA', 'Clic', 'Bouton Principal');
    });
    
    // Tracking des contacts
    document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]').forEach(link => {
        link.addEventListener('click', function() {
            trackEvent('Contact', 'Clic', this.href);
        });
    });
    
    // Ajouter des animations au défilement
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                trackEvent('Engagement', 'Scroll', entry.target.tagName);
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const elementsToAnimate = document.querySelectorAll('.service-card, .service-detail-card, .contact-card');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
    
    // Schema.org dynamique pour la page
    const dynamicSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": document.title,
        "description": document.querySelector('meta[name="description"]').content,
        "url": window.location.href,
        "lastReviewed": new Date().toISOString().split('T')[0]
    };
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(dynamicSchema);
    document.head.appendChild(script);
});

// Fonction pour scroller vers la section contact
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth'
    });
}

// Gestion du bouton CTA
document.querySelector('.cta-button')?.addEventListener('click', scrollToContact);
