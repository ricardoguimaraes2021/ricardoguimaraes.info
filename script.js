// Language Management
let currentLanguage = localStorage.getItem('language') || 'pt';

function getNestedTranslation(obj, path) {
    return path.split('.').reduce((o, p) => o && o[p], obj);
}

function updateLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    
    // Update all elements with data-i18n attribute
    // Process elements in order - parent elements first, then children
    const allElements = Array.from(document.querySelectorAll('[data-i18n]'));
    
    // Sort: elements without children with data-i18n first
    allElements.sort((a, b) => {
        const aHasChildren = a.querySelector('[data-i18n]') !== null;
        const bHasChildren = b.querySelector('[data-i18n]') !== null;
        if (aHasChildren && !bHasChildren) return 1;
        if (!aHasChildren && bHasChildren) return -1;
        return 0;
    });
    
    allElements.forEach(element => {
        // Skip if element has children with data-i18n (they will be updated separately)
        if (element.querySelector('[data-i18n]')) {
            return;
        }
        
        const key = element.getAttribute('data-i18n');
        const translation = getNestedTranslation(translations[lang], key);
        
        if (translation) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.value = translation;
            } else if (element.hasAttribute('placeholder')) {
                element.setAttribute('placeholder', translation);
            } else {
                element.textContent = translation;
            }
        }
    });
    
    // Update language selector buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });

    // If modal is open, update its content
    if (projectModal && projectModal.classList.contains('active') && currentProjectId) {
        openProjectModal(currentProjectId);
    }

    // Reload project assets (icons)
    if (typeof window.loadProjectAssetsOnLanguageChange === 'function') {
        window.loadProjectAssetsOnLanguageChange();
    }
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    updateLanguage(currentLanguage);
    // Load project assets after language is set
    setTimeout(() => {
        if (typeof loadProjectAssets === 'function') {
            loadProjectAssets();
        }
    }, 300);
});

// Language selector buttons
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        updateLanguage(lang);
    });
});

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Enhanced Smooth Scroll Function with better browser compatibility
function smoothScrollTo(target, offset = 80, duration = 800) {
    const targetElement = typeof target === 'string' ? document.querySelector(target) : target;
    if (!targetElement) {
        console.warn('Smooth scroll target not found:', target);
        return;
    }
    
    const startPosition = window.pageYOffset || window.scrollY || document.documentElement.scrollTop;
    const targetPosition = Math.max(0, targetElement.getBoundingClientRect().top + startPosition - offset);
    const distance = targetPosition - startPosition;
    
    // If distance is very small, just scroll immediately
    if (Math.abs(distance) < 10) {
        return;
    }
    
    // Check if browser supports native smooth scroll
    const supportsSmoothScroll = 'scrollBehavior' in document.documentElement.style || 
                                  (window.CSS && CSS.supports && CSS.supports('scroll-behavior', 'smooth')) ||
                                  'scrollBehavior' in document.body.style;
    
    if (supportsSmoothScroll) {
        try {
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            return;
        } catch (e) {
            // Fall through to polyfill if native fails
        }
    }
    
    // Polyfill for browsers that don't support smooth scroll
    let startTime = null;
    let animationId = null;
    
    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    }
    
    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const ease = easeInOutCubic(progress);
        
        const currentPosition = startPosition + distance * ease;
        window.scrollTo(0, currentPosition);
        
        if (timeElapsed < duration) {
            animationId = requestAnimationFrame(animation);
        } else {
            // Ensure we end at exactly the target position
            window.scrollTo(0, targetPosition);
            cancelAnimationFrame(animationId);
        }
    }
    
    animationId = requestAnimationFrame(animation);
}

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Skip project links and mailto/tel links
        if (anchor.classList.contains('project-link') || 
            anchor.getAttribute('href').startsWith('#!') ||
            anchor.getAttribute('href') === '#') {
            return;
        }
        
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                smoothScrollTo(target, 80, 800);
            }
        });
    });
    
    // Smooth scroll for navigation links specifically
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    // Close mobile menu if open
                    const hamburger = document.querySelector('.hamburger');
                    const navMenu = document.querySelector('.nav-menu');
                    if (hamburger && navMenu) {
                        hamburger.classList.remove('active');
                        navMenu.classList.remove('active');
                    }
                    smoothScrollTo(target, 80, 800);
                }
            }
        });
    });
    
    // Smooth scroll for hero buttons
    document.querySelectorAll('.hero-buttons a[href^="#"]').forEach(button => {
        button.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    smoothScrollTo(target, 80, 800);
                }
            }
        });
    });
    
    // Smooth scroll for footer links (if any)
    document.querySelectorAll('footer a[href^="#"]').forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    smoothScrollTo(target, 80, 800);
                }
            }
        });
    });
});

// Make smoothScrollTo available globally
window.smoothScrollTo = smoothScrollTo;

// CV Download - Language-based file selection
// Os ficheiros PDF devem estar na raiz do projeto:
// - RICARDO-GUIMARÃES-Resume.pdf (Português)
// - RICARDO-GUIMARÃES-Resume_EN.pdf (Inglês)
function getCvDownloadLink() {
    const cvFiles = {
        'pt': 'RICARDO-GUIMARÃES-Resume.pdf',
        'en': 'RICARDO-GUIMARÃES-Resume_EN.pdf'
    };
    
    return cvFiles[currentLanguage] || cvFiles['pt']; // Fallback para PT se idioma não encontrado
}

function setupCvDownload() {
    const cvLinks = document.querySelectorAll('#cvDownload, #heroCvDownload, #contactCvDownload');
    
    cvLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const cvFile = getCvDownloadLink();
            // Cria um link temporário e inicia o download
            // Usa encodeURI para garantir que caracteres especiais são tratados corretamente
            const linkElement = document.createElement('a');
            linkElement.href = encodeURI(cvFile);
            linkElement.download = cvFile;
            linkElement.style.display = 'none';
            document.body.appendChild(linkElement);
            linkElement.click();
            document.body.removeChild(linkElement);
        });
    });
}

setupCvDownload();

// Active navigation link on scroll
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            if (navLink) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', scrollActive);

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Enhanced scroll animations with fade-in for multiple elements
const enhancedObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const enhancedObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('fade-in-visible');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100); // Stagger animation
            enhancedObserver.unobserve(entry.target);
        }
    });
}, enhancedObserverOptions);

// Observe project cards and info cards
document.addEventListener('DOMContentLoaded', () => {
    // Original animations for project cards, contact items
    const animateElements = document.querySelectorAll('.project-card, .contact-item');
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Enhanced fade-in for section titles and subtitles
    const sectionTitles = document.querySelectorAll('.section-title, .section-subtitle');
    sectionTitles.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        enhancedObserver.observe(el);
    });

    // Fade-in for hero elements (in order: title -> subtitle -> description -> buttons -> social)
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description, .hero-buttons, .hero-social');
    const heroElementsCount = heroElements.length;
    
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.8s ease, transform 0.8s ease`;
        const delay = 200 + (index * 200); // Stagger each element by 200ms
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, delay);
    });

    // Scroll indicator appears last, after all hero elements have animated
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.transition = 'opacity 1s ease';
        // Wait for all hero elements to finish animating + extra delay
        const totalDelay = 200 + (heroElementsCount * 200) + 500; // Base + hero animations + 500ms extra
        setTimeout(() => {
            scrollIndicator.style.opacity = '1';
        }, totalDelay);
    }

    // Fade-in for about text paragraphs
    const aboutTexts = document.querySelectorAll('.about-text p, .about-intro');
    aboutTexts.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        enhancedObserver.observe(el);
    });

    // Fade-in for skill categories, experience and education items
    const skillCategories = document.querySelectorAll('.skill-category, .experience-item, .education-item');
    skillCategories.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        enhancedObserver.observe(el);
    });

    // Fade-in for contact CTA
    const contactCta = document.querySelector('.contact-cta');
    if (contactCta) {
        contactCta.style.opacity = '0';
        contactCta.style.transform = 'translateY(30px)';
        contactCta.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        enhancedObserver.observe(contactCta);
    }
});

// Navbar background on scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// Add active class to nav links
const navLinks = document.querySelectorAll('.nav-link:not(.cv-download)');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Project Modal Management
let currentProjectId = null;
let projectModal = null;
let modalClose = null;
let projectCards = null;

function openProjectModal(projectId) {
    // Ensure modal is initialized
    if (!projectModal) {
        projectModal = document.getElementById('projectModal');
    }
    if (!projectModal) {
        console.error('Project modal not found');
        return;
    }
    
    // Ensure translations are loaded
    if (typeof translations === 'undefined' || typeof currentLanguage === 'undefined') {
        console.error('Translations not loaded');
        return;
    }
    
    currentProjectId = projectId;
    const projectData = translations[currentLanguage]?.projects?.[projectId];
    if (!projectData) {
        console.error('Project data not found for:', projectId);
        return;
    }

    // Set modal content
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    
    if (modalTitle) modalTitle.textContent = projectData.name;
    if (modalDescription) modalDescription.textContent = projectData.fullDescription || projectData.description;

    // Set implemented features
    const implementedList = document.getElementById('modalImplemented');
    if (implementedList) {
        implementedList.innerHTML = '';
        if (projectData.implemented && projectData.implemented.length > 0) {
            projectData.implemented.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                implementedList.appendChild(li);
            });
        }
    }

    // Set technologies
    const technologiesContainer = document.getElementById('modalTechnologies');
    if (technologiesContainer) {
        technologiesContainer.innerHTML = '';
        if (projectData.technologies && projectData.technologies.length > 0) {
            projectData.technologies.forEach(tech => {
                const tag = document.createElement('span');
                tag.className = 'tech-tag';
                tag.textContent = tech;
                technologiesContainer.appendChild(tag);
            });
        }
    }

    // Set highlights
    const highlightsList = document.getElementById('modalHighlights');
    if (highlightsList) {
        highlightsList.innerHTML = '';
        if (projectData.highlights && projectData.highlights.length > 0) {
            projectData.highlights.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                highlightsList.appendChild(li);
            });
        }
    }

    // Set GitHub link
    const githubLink = document.getElementById('modalGitHubLink');
    if (githubLink) {
        if (projectData.githubUrl) {
            githubLink.href = projectData.githubUrl;
            githubLink.style.display = 'inline-block';
        } else {
            githubLink.style.display = 'none';
        }
    }

    // Update modal translations
    updateModalTranslations();

    // Show modal
    if (projectModal) {
        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeProjectModal() {
    if (projectModal) {
        projectModal.classList.remove('active');
        document.body.style.overflow = '';
        currentProjectId = null;
    }
}

function updateModalTranslations() {
    const lang = translations[currentLanguage].projects.modal;
    document.querySelectorAll('[data-i18n^="projects.modal"]').forEach(element => {
        const key = element.getAttribute('data-i18n').replace('projects.modal.', '');
        const translation = lang[key];
        if (translation) {
            element.textContent = translation;
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('active')) {
        closeProjectModal();
    }
});

// Initialize project modal on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit to ensure all scripts are loaded
    setTimeout(() => {
        // Initialize modal elements
        projectModal = document.getElementById('projectModal');
        modalClose = document.getElementById('modalClose');
        projectCards = document.querySelectorAll('.project-card[data-project]');

        // Event listeners for project cards
        if (projectCards && projectCards.length > 0) {
            projectCards.forEach(card => {
                card.addEventListener('click', function(e) {
                    // Don't open modal if clicking on a link
                    if (e.target.closest('a.project-link')) {
                        return;
                    }
                    
                    // Don't open modal if clicking directly on icons
                    if (e.target.closest('.tech-icon-wrapper') || e.target.closest('.tech-icon')) {
                        return;
                    }
                    
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const projectId = this.getAttribute('data-project');
                    if (projectId) {
                        // Re-check modal if not initialized
                        if (!projectModal) {
                            projectModal = document.getElementById('projectModal');
                        }
                        if (projectModal) {
                            openProjectModal(projectId);
                        } else {
                            console.error('Modal element not found');
                        }
                    }
                });

                // Keyboard support
                card.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        const projectId = card.getAttribute('data-project');
                        if (projectId) {
                            if (!projectModal) {
                                projectModal = document.getElementById('projectModal');
                            }
                            if (projectModal) {
                                openProjectModal(projectId);
                            }
                        }
                    }
                });
            });
        }

        // Close modal events
        if (modalClose) {
            modalClose.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                closeProjectModal();
            });
        }

        if (projectModal) {
            projectModal.addEventListener('click', (e) => {
                if (e.target === projectModal) {
                    closeProjectModal();
                }
            });
        }
    }, 100);

    // Theme Toggle Management (initialize immediately)
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;

    function getTheme() {
        return localStorage.getItem('theme') || 'dark';
    }

    function setTheme(theme) {
        localStorage.setItem('theme', theme);
        htmlElement.setAttribute('data-theme', theme);
    }

    function toggleTheme() {
        const currentTheme = getTheme();
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    }

    // Initialize theme
    const savedTheme = getTheme();
    setTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
});

