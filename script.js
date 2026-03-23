// Filter Cakes by Category
document.addEventListener('DOMContentLoaded', function() {
    // Category Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cakeCards = document.querySelectorAll('.cake-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            cakeCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // WhatsApp Order Buttons
    const orderButtons = document.querySelectorAll('.order-btn');
    const phoneNumber = '255XXXXXXXXX'; // WEKA NAMBA YAKO HAPA
    
    orderButtons.forEach(button => {
        button.addEventListener('click', function() {
            const cakeName = this.getAttribute('data-cake');
            const message = `Habari! Ninataka kuagiza ${cakeName}.`;
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            
            window.open(whatsappURL, '_blank');
        });
    });
    
    // Contact Form Submission
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const cakeType = this.querySelector('select').value;
            const details = this.querySelector('textarea').value;
            
            const message = `Habari! Mimi ni ${name}. Ninataka kuagiza mkate wa ${cakeType}. Namba yangu: ${phone}. Maelezo: ${details}`;
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            
            window.open(whatsappURL, '_blank');
            
            // Reset form
            this.reset();
            alert('Fomu imetumwa! Tutaungana nawe kwenye WhatsApp.');
        });
    }
    
    // Smooth Scrolling for Navigation Links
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
            }
        });
    });
    
    // Add Animation on Scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');
            }
        });
    }, observerOptions);
    
    // Observe elements to animate
    document.querySelectorAll('.cake-card, .service-card, .feature').forEach(el => {
        observer.observe(el);
    });
    
    // Update Year in Footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});