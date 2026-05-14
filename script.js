// -----------------------------------------
// Navigation & Hamburger Menu
// -----------------------------------------
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger Toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animate hamburger icon
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.querySelector('i').classList.remove('fa-times');
        hamburger.querySelector('i').classList.add('fa-bars');
    });
});

// -----------------------------------------
// Scroll Reveal Animation
// -----------------------------------------
const reveals = document.querySelectorAll('.reveal');

function checkReveal() {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;
    
    reveals.forEach(reveal => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
}

// Trigger once on load
checkReveal();

// Trigger on scroll
window.addEventListener('scroll', checkReveal);


// -----------------------------------------
// Quotes Carousel
// -----------------------------------------
const quotes = [
    "\"If you want to shine like a sun, first burn like a sun.\"",
    "\"Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.\"",
    "\"To succeed in your mission, you must have single-minded devotion to your goal.\"",
    "\"Man needs his difficulties because they are necessary to enjoy success.\"",
    "\"Let us sacrifice our today so that our children can have a better tomorrow.\""
];

const quoteText = document.getElementById('quoteText');
const prevBtn = document.getElementById('prevQuote');
const nextBtn = document.getElementById('nextQuote');

let currentQuote = 0;

function updateQuote() {
    quoteText.style.opacity = 0;
    setTimeout(() => {
        quoteText.innerText = quotes[currentQuote];
        quoteText.style.opacity = 1;
    }, 400); // Wait for fade out
}

quoteText.style.transition = 'opacity 0.4s ease-in-out';

nextBtn.addEventListener('click', () => {
    currentQuote = (currentQuote + 1) % quotes.length;
    updateQuote();
});

prevBtn.addEventListener('click', () => {
    currentQuote = (currentQuote - 1 + quotes.length) % quotes.length;
    updateQuote();
});

// Auto rotate quotes
setInterval(() => {
    currentQuote = (currentQuote + 1) % quotes.length;
    updateQuote();
}, 6000);
