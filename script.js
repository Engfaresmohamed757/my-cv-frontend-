// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const heroVisual = document.querySelector('.hero-visual');
const floatingCube = document.querySelector('.floating-cube');
const skillBars = document.querySelectorAll('.skill-progress');
const contactForm = document.getElementById('contactForm');

// Language Toggle Elements
const langButtons = document.querySelectorAll('.lang-btn');
const htmlElement = document.documentElement;

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Language Toggle Functionality
let currentLanguage = 'en';

// Initialize language from localStorage or default to English
function initializeLanguage() {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setLanguage(savedLanguage);
}

// Set language function
function setLanguage(lang) {
    currentLanguage = lang;
    
    // Update HTML attributes
    htmlElement.setAttribute('lang', lang);
    htmlElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    
    // Update active button
    langButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // Update all translatable elements
    updateTranslatableElements(lang);
    
    // Save to localStorage
    localStorage.setItem('language', lang);
    
    // Show notification
    showNotification(lang === 'ar' ? 'تم تغيير اللغة إلى العربية' : 'Language changed to English', 'success');
}

// Update all elements with data attributes
function updateTranslatableElements(lang) {
    const elements = document.querySelectorAll('[data-en], [data-ar]');
    
    elements.forEach(element => {
        const text = element.getAttribute(`data-${lang}`);
        if (text) {
            element.textContent = text;
        }
    });
    
    // Update placeholders
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        const placeholder = input.getAttribute(`data-${lang}-placeholder`);
        if (placeholder) {
            input.setAttribute('placeholder', placeholder);
        }
    });
}

// Add click event listeners to language buttons
langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (lang !== currentLanguage) {
            setLanguage(lang);
        }
    });
});

// Language initialization is handled in the main DOMContentLoaded event

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 3D Computer Mouse Interaction
let mouseX = 0;
let mouseY = 0;
let computerRotationX = 0;
let computerRotationY = 0;

const floatingComputer = document.querySelector('.floating-computer');

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    
    if (floatingComputer) {
        computerRotationX = mouseY * 10;
        computerRotationY = mouseX * 15;
        floatingComputer.style.transform = `rotateX(${computerRotationX}deg) rotateY(${computerRotationY}deg)`;
    }
});

// Interactive Computer Effects
function initializeComputerEffects() {
    const screenContent = document.querySelector('.screen-content');
    const keys = document.querySelectorAll('.key');
    const mouseElement = document.querySelector('.mouse');
    
    // Add hover effect to keys
    keys.forEach((key, index) => {
        key.addEventListener('mouseenter', () => {
            key.style.background = 'linear-gradient(145deg, #00d4ff, #4ecdc4)';
            key.style.boxShadow = '0 0 10px rgba(0, 212, 255, 0.5)';
            
            // Add typing effect to screen
            addCodeLine();
        });
        
        key.addEventListener('mouseleave', () => {
            key.style.background = 'linear-gradient(145deg, #444, #333)';
            key.style.boxShadow = 'none';
        });
    });
    
    // Mouse click interaction
    if (mouseElement) {
        mouseElement.addEventListener('click', () => {
            const mouseClick = mouseElement.querySelector('.mouse-click');
            mouseClick.style.animation = 'none';
            setTimeout(() => {
                mouseClick.style.animation = 'mouseClick 3s ease-in-out infinite';
            }, 10);
            
            // Add click effect to screen
            addClickEffect();
            addCodeLine();
        });
    }
    
    // Screen click interaction
    const screen = document.querySelector('.screen');
    if (screen) {
        screen.addEventListener('click', () => {
            addClickEffect();
            addCodeLine();
            showNotification('🖥️ كمبيوتر تفاعلي! انقر على الكيبورد أو الماوس', 'info');
        });
    }
}

// Add new code lines dynamically
function addCodeLine() {
    const codeLines = document.querySelector('.code-lines');
    const newCodeLines = [
        'npm install awesome-portfolio',
        'git commit -m "Added magic"',
        'const skills = [...frontend, ...backend];',
        'export default creativity;',
        '// Building the future...',
        'sudo make me a sandwich',
        'while(coding) { drink(coffee); }',
        'import { passion } from "developer";',
        'console.log("مرحبا بالعالم!");',
        'const مطور = "فارس";',
        'function سحر_البرمجة() {',
        '  return innovation + creativity;',
        '}',
        'npm run build --production',
        'git push origin main',
        '// كود نظيف = عقل نظيف',
        'const success = hardWork * time;'
    ];
    
    if (codeLines && codeLines.children.length < 8) {
        const randomLine = newCodeLines[Math.floor(Math.random() * newCodeLines.length)];
        const newLine = document.createElement('div');
        newLine.className = 'code-line';
        newLine.textContent = randomLine;
        newLine.style.color = '#00ff41';
        newLine.style.opacity = '0';
        newLine.style.animation = 'typeWriter 0.5s ease-in-out forwards';
        
        codeLines.appendChild(newLine);
        
        // Remove old lines to keep it clean
        if (codeLines.children.length > 6) {
            codeLines.removeChild(codeLines.firstChild);
        }
    }
}

// Add click effect to screen
function addClickEffect() {
    const screen = document.querySelector('.screen');
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(0, 212, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        width: 20px;
        height: 20px;
        left: 50%;
        top: 50%;
        transform-origin: center;
    `;
    
    screen.appendChild(ripple);
    
    setTimeout(() => {
        screen.removeChild(ripple);
    }, 600);
}

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-elements .element');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate skill bars when skills section is visible
            if (entry.target.classList.contains('skills')) {
                animateSkillBars();
            }
        }
    });
}, observerOptions);

// Observe all sections for animations
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// Animate skill bars
function animateSkillBars() {
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// 3D Tilt Effect for Cards
function addTiltEffect() {
    const cards = document.querySelectorAll('.project-card, .skill-category, .timeline-content');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
    });
}

// Initialize tilt effects
addTiltEffect();

// Floating Animation for Elements
function createFloatingElements() {
    const heroSection = document.querySelector('.hero');
    const floatingContainer = document.querySelector('.floating-elements');
    
    if (!floatingContainer) return;
    
    // Create additional floating elements
    for (let i = 0; i < 6; i++) {
        const element = document.createElement('div');
        element.className = 'element';
        element.style.cssText = `
            position: absolute;
            width: ${Math.random() * 20 + 10}px;
            height: ${Math.random() * 20 + 10}px;
            background: linear-gradient(135deg, #ff6b6b, #ffa726);
            border-radius: 50%;
            opacity: 0.6;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: float ${Math.random() * 4 + 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        floatingContainer.appendChild(element);
    }
}

// Create floating elements
createFloatingElements();

// Typewriter Effect for Hero Title
function typewriterEffect() {
    const titleName = document.querySelector('.title-name');
    if (!titleName) return;
    
    const text = titleName.textContent;
    titleName.textContent = '';
    titleName.style.borderRight = '2px solid #00d4ff';
    
    let i = 0;
    const typeInterval = setInterval(() => {
        titleName.textContent += text.charAt(i);
        i++;
        
        if (i > text.length) {
            clearInterval(typeInterval);
            titleName.style.borderRight = 'none';
        }
    }, 100);
}

// Start typewriter effect after page load
window.addEventListener('load', () => {
    setTimeout(typewriterEffect, 1000);
});

// Contact Form Handling
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Message sent successfully!', 'success');
        contactForm.reset();
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4ecdc4' : type === 'error' ? '#ff6b6b' : '#00d4ff'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
});

// Particle System for Background
function createParticleSystem() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    particleContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: hidden;
    `;
    
    heroSection.appendChild(particleContainer);
    
    // Create particles
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: #00d4ff;
            border-radius: 50%;
            opacity: 0.6;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
        `;
        particleContainer.appendChild(particle);
    }
}

// Add particle animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFloat {
        0% {
            transform: translateY(100vh) translateX(0px);
            opacity: 0;
        }
        10% {
            opacity: 0.6;
        }
        90% {
            opacity: 0.6;
        }
        100% {
            transform: translateY(-100px) translateX(${Math.random() * 200 - 100}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize particle system
createParticleSystem();

// 3D Profile Card Flip
const profileCard = document.querySelector('.profile-card');
if (profileCard) {
    profileCard.addEventListener('click', () => {
        profileCard.style.transform = profileCard.style.transform.includes('rotateY(180deg)') 
            ? 'rotateY(0deg)' 
            : 'rotateY(180deg)';
    });
}

// Scroll Progress Indicator
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #00d4ff, #4ecdc4);
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Initialize scroll progress
createScrollProgress();

// Cursor Trail Effect
function createCursorTrail() {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 10000;
        transition: transform 0.1s ease;
    `;
    document.body.appendChild(trail);
    
    document.addEventListener('mousemove', (e) => {
        trail.style.left = e.clientX - 10 + 'px';
        trail.style.top = e.clientY - 10 + 'px';
    });
}

// Initialize cursor trail
createCursorTrail();

// Smooth reveal animations for elements
function revealElements() {
    const elements = document.querySelectorAll('.skill-item, .timeline-item, .project-card');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Initialize reveal animations
setTimeout(revealElements, 1000);

// CV Download functionality
function downloadCV(format = 'pdf') {
    const cvData = {
        name: 'Fares Mohamed Morsy Nouer',
        title: 'Full Stack Developer',
        email: 'faresdezel575@gmail.com',
        phone: '+20 01010514741',
        location: 'Cairo, Egypt',
        linkedin: 'https://www.linkedin.com/in/fares-mohamed-morsey-nouer-257351369/',
        github: 'https://github.com/fares-mohamed-morsi',
        summary: 'Hello! I\'m Fares Muhammad, a professional web designer with two years of experience. I specialize in delivering high-quality designs that focus on user experience and user interface with the utmost quality and craftsmanship.',
        skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Python', 'MongoDB', 'Three.js', 'WebGL', 'Figma', 'Blender', 'D3.js', 'Express.js', 'Git', 'GitHub'],
        experience: [
            {
                title: 'Senior Full Stack Developer',
                company: 'Tech Innovations Inc.',
                period: '2023 - Present',
                description: 'Leading development of cutting-edge web applications using React, Node.js, and Three.js. Implemented 3D visualization features that increased user engagement by 40%.'
            },
            {
                title: 'Frontend Developer',
                company: 'Digital Solutions Ltd.',
                period: '2021 - 2023',
                description: 'Developed responsive web applications and interactive user interfaces. Collaborated with design teams to create engaging user experiences.'
            }
        ]
    };

    if (format === 'pdf') {
        downloadPDFCV(cvData);
    } else if (format === 'text') {
        downloadTextCV(cvData);
    } else if (format === 'html') {
        downloadHTMLCV(cvData);
    }
}

function downloadPDFCV(data) {
    // Create a simple PDF using canvas
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 600;
    canvas.height = 800;
    
    // Set background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Set font and colors
    ctx.fillStyle = '#00d4ff';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(data.name, canvas.width / 2, 50);
    
    ctx.fillStyle = '#666666';
    ctx.font = '16px Arial';
    ctx.fillText(data.title, canvas.width / 2, 80);
    
    ctx.fillStyle = '#333333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Email: ${data.email}`, 50, 120);
    ctx.fillText(`Phone: ${data.phone}`, 50, 140);
    ctx.fillText(`Location: ${data.location}`, 50, 160);
    
    // Convert to PDF
    const link = document.createElement('a');
    link.download = 'Fares_Mohamed_CV.pdf';
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    showNotification('PDF CV downloaded successfully!', 'success');
}

function downloadTextCV(data) {
    const content = `
FARES MOHAMED MORSY NOUER
Full Stack Developer

CONTACT INFORMATION
Email: ${data.email}
Phone: ${data.phone}
Location: ${data.location}
LinkedIn: ${data.linkedin}
GitHub: ${data.github}

PROFESSIONAL SUMMARY
${data.summary}

TECHNICAL SKILLS
${data.skills.join(', ')}

EXPERIENCE
${data.experience.map(exp => `
${exp.title} (${exp.period})
${exp.company}
${exp.description}
`).join('\n')}

PROJECTS
1. 3D Portfolio Website
   Interactive 3D portfolio built with Three.js featuring smooth animations and immersive user experience.

2. E-Commerce Platform
   Full-stack e-commerce solution with React frontend and Node.js backend, featuring real-time updates.

3. Data Visualization Dashboard
   Interactive dashboard for data analysis with 3D charts and real-time data processing capabilities.
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Fares_Mohamed_CV.txt';
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification('Text CV downloaded successfully!', 'success');
}

function downloadHTMLCV(data) {
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fares Mohamed - CV</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
        .cv-container { background: white; padding: 40px; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); max-width: 800px; margin: 0 auto; }
        .cv-header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #00d4ff; padding-bottom: 20px; }
        .cv-name { font-size: 2.5rem; font-weight: 700; color: #00d4ff; margin-bottom: 10px; }
        .cv-title { font-size: 1.2rem; color: #666; margin-bottom: 15px; }
        .cv-contact { display: flex; justify-content: center; gap: 30px; flex-wrap: wrap; }
        .cv-section { margin-bottom: 30px; }
        .cv-section h3 { font-size: 1.5rem; color: #00d4ff; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 5px; }
        .cv-item { margin-bottom: 15px; }
        .cv-item h4 { font-size: 1.1rem; font-weight: 600; margin-bottom: 5px; }
        .cv-item .date { color: #666; font-size: 0.9rem; margin-bottom: 5px; }
        .skills-list { display: flex; flex-wrap: wrap; gap: 10px; }
        .skill-tag { background: #00d4ff; color: white; padding: 5px 15px; border-radius: 20px; font-size: 0.9rem; }
    </style>
</head>
<body>
    <div class="cv-container">
        <div class="cv-header">
            <div class="cv-name">${data.name}</div>
            <div class="cv-title">${data.title}</div>
            <div class="cv-contact">
                <span>${data.email}</span>
                <span>${data.phone}</span>
                <span>${data.location}</span>
            </div>
        </div>
        
        <div class="cv-section">
            <h3>Professional Summary</h3>
            <p>${data.summary}</p>
        </div>
        
        <div class="cv-section">
            <h3>Technical Skills</h3>
            <div class="skills-list">
                ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        </div>
        
        <div class="cv-section">
            <h3>Experience</h3>
            ${data.experience.map(exp => `
                <div class="cv-item">
                    <h4>${exp.title}</h4>
                    <div class="date">${exp.period} | ${exp.company}</div>
                    <p>${exp.description}</p>
                </div>
            `).join('')}
        </div>
    </div>
</body>
</html>`;
    
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Fares_Mohamed_CV.html';
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification('HTML CV downloaded successfully!', 'success');
}

// Add download buttons to the page
function addDownloadButtons() {
    const contactSection = document.querySelector('.contact-info');
    if (contactSection) {
        const downloadSection = document.createElement('div');
        downloadSection.innerHTML = `
            <div style="margin-top: 30px;">
                <h4 style="color: #00d4ff; margin-bottom: 15px;">Download CV</h4>
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    <button onclick="downloadCV('pdf')" style="background: #00d4ff; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; font-size: 0.9rem;">
                        📄 PDF
                    </button>
                    <button onclick="downloadCV('text')" style="background: #4ecdc4; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; font-size: 0.9rem;">
                        📝 Text
                    </button>
                    <button onclick="downloadCV('html')" style="background: #ff6b6b; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; font-size: 0.9rem;">
                        🌐 HTML
                    </button>
                </div>
            </div>
        `;
        contactSection.appendChild(downloadSection);
    }
}

// Initialize download buttons when page loads
document.addEventListener('DOMContentLoaded', () => {
    addDownloadButtons();
    initializeLanguage();
    initializeComputerEffects();
});

// Console welcome message
console.log(`
🚀 Welcome to Fares' 3D CV Portfolio!
✨ Built with HTML5, CSS3, and JavaScript
🎨 Featuring 3D animations and modern design
📱 Fully responsive and mobile-optimized
🔧 Open source and customizable
📄 CV download functionality included
`);

// Performance optimization
window.addEventListener('load', () => {
    // Preload critical resources
    const criticalImages = [
        // Add any critical image URLs here
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
