// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Event Data
const eventsData = {
    1: {
        title: "International Science Fair 2023",
        date: "October 25, 2023",
        time: "9:00 AM - 5:00 PM",
        location: "Main Auditorium, Science Building",
        attendees: "500+ expected attendees",
        description: "Join us for our annual International Science Fair showcasing innovative projects from students across the globe. This event features cutting-edge research presentations, interactive exhibits, and keynote speeches from leading scientists in various fields."
    },
    2: {
        title: "Career Expo 2023",
        date: "October 30, 2023",
        time: "10:00 AM - 6:00 PM",
        location: "Convention Center, Campus Grounds",
        attendees: "100+ companies participating",
        description: "Connect with top employers from various industries at our annual Career Expo. This is your opportunity to explore internship and job opportunities, network with professionals, and attend career development workshops."
    },
    3: {
        title: "Alumni Homecoming & Networking",
        date: "November 5, 2023",
        time: "6:00 PM - 9:00 PM",
        location: "University Hall, Alumni Building",
        attendees: "300+ alumni expected",
        description: "Reconnect with old friends and expand your professional network at our annual alumni homecoming event. Enjoy an evening of cocktails, dinner, and meaningful conversations with fellow graduates from various graduating classes."
    }
};

// Popup Elements
const popupOverlay = document.getElementById('popupOverlay');
const closePopup = document.querySelector('.close-popup');
const popupTitle = document.getElementById('popupTitle');
const popupDate = document.getElementById('popupDate');
const popupTime = document.getElementById('popupTime');
const popupLocation = document.getElementById('popupLocation');
const popupAttendees = document.getElementById('popupAttendees');
const popupDescription = document.getElementById('popupDescription');

// Event Button Click Handler
document.querySelectorAll('.btn-event').forEach(button => {
    button.addEventListener('click', () => {
        const eventId = button.getAttribute('data-event');
        const eventData = eventsData[eventId];
        
        if (eventData) {
            popupTitle.textContent = eventData.title;
            popupDate.textContent = eventData.date;
            popupTime.textContent = eventData.time;
            popupLocation.textContent = eventData.location;
            popupAttendees.textContent = eventData.attendees;
            popupDescription.textContent = eventData.description;
            
            popupOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close Popup
closePopup.addEventListener('click', () => {
    popupOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close popup when clicking outside
popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) {
        popupOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Close popup with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popupOverlay.classList.contains('active')) {
        popupOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe elements to animate
document.querySelectorAll('.feature-card, .event-card').forEach(el => {
    observer.observe(el);
});

// Form submission handling
document.querySelector('.newsletter button').addEventListener('click', (e) => {
    e.preventDefault();
    const emailInput = document.querySelector('.newsletter input');
    const email = emailInput.value;
    
    if (email && validateEmail(email)) {
        alert('Thank you for subscribing to our newsletter!');
        emailInput.value = '';
    } else {
        alert('Please enter a valid email address.');
    }
});

// Email validation function
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Apply Now button functionality
document.querySelector('.btn-apply').addEventListener('click', () => {
    alert('Redirecting to application portal...');
    // In a real implementation, this would redirect to the application page
});

// Login button functionality
document.querySelector('.btn-login').addEventListener('click', () => {
    alert('Redirecting to login page...');
    // In a real implementation, this would redirect to the login page
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.05)';
    }
});

// Initialize animations on page load
window.addEventListener('DOMContentLoaded', () => {
    // Add animation class to hero elements with delay
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroButtons = document.querySelector('.hero-buttons');
    const stats = document.querySelector('.stats');
    
    setTimeout(() => heroTitle.classList.add('animate'), 300);
    setTimeout(() => heroSubtitle.classList.add('animate'), 600);
    setTimeout(() => heroButtons.classList.add('animate'), 900);
    setTimeout(() => stats.classList.add('animate'), 1200);
});