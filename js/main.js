/**
 * Boi's Hair Salon - Student Project JS
 */

document.addEventListener('DOMContentLoaded', () => {

    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            
            // Simple alert for student project level
            alert('Thank you for your message! We will get back to you soon.');
            
            // Reset form
            contactForm.reset();
        });
    }

    console.log('Boi\'s Salon Website - Year 1 Project Loaded');
});
