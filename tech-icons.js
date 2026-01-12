// Technology Icons Mapping and Rendering
const techIcons = {
    // Languages
    'Python': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        name: 'Python'
    },
    'JavaScript': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
        name: 'JavaScript'
    },
    'HTML/CSS': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
        name: 'HTML/CSS'
    },
    'HTML': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
        name: 'HTML'
    },
    'CSS': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
        name: 'CSS'
    },
    'C#': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
        name: 'C#'
    },
    
    // Frameworks & Libraries
    'React': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
        name: 'React'
    },
    'Laravel': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg',
        name: 'Laravel'
    },
    'PHP': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
        name: 'PHP'
    },
    'Node.js': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
        name: 'Node.js'
    },
    'Express': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
        name: 'Express'
    },
    'Django': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg',
        name: 'Django'
    },
    'Flask': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg',
        name: 'Flask'
    },
    'Bootstrap': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
        name: 'Bootstrap'
    },
    
    // Databases
    'MongoDB': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
        name: 'MongoDB'
    },
    'PostgreSQL': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
        name: 'PostgreSQL'
    },
    'MySQL': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
        name: 'MySQL'
    },
    'SQL': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
        name: 'SQL'
    },
    'SQLite': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg',
        name: 'SQLite'
    },
    
    // Tools & Services
    'Docker': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
        name: 'Docker'
    },
    'Discord.js': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
        name: 'Discord.js'
    },
    'Discord.py': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        name: 'Discord.py'
    },
    'Socket.io': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg',
        name: 'Socket.io'
    },
    
    // Other
    'FFmpeg': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ffmpeg/ffmpeg-original.svg',
        name: 'FFmpeg'
    },
    'Tkinter': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        name: 'Tkinter'
    },
    'Pillow': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        name: 'Pillow'
    },
    'PyPDF2': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        name: 'PyPDF2'
    },
    'Steam API': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/steam/steam-original.svg',
        name: 'Steam API'
    },
    'Web Scraping': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        name: 'Web Scraping'
    },
    'BeautifulSoup': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        name: 'BeautifulSoup'
    },
    'Telegram Bot API': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        name: 'Telegram Bot API'
    },
    'Selenium': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/selenium/selenium-original.svg',
        name: 'Selenium'
    },
    'REST APIs': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
        name: 'REST APIs'
    },
    // .NET & Microsoft
    'ASP.NET Core': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',
        name: 'ASP.NET Core'
    },
    'ASP.NET': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',
        name: 'ASP.NET'
    },
    '.NET': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',
        name: '.NET'
    },
    'Entity Framework': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',
        name: 'Entity Framework'
    },
    'SQL Server': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
        name: 'SQL Server'
    },
    // Frontend Modern
    'TypeScript': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
        name: 'TypeScript'
    },
    'TailwindCSS': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg',
        name: 'TailwindCSS'
    },
    'Vite': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
        name: 'Vite'
    },
    // Android & Mobile
    'Kotlin': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg',
        name: 'Kotlin'
    },
    'Android': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg',
        name: 'Android'
    },
    'Jetpack Compose': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg',
        name: 'Jetpack Compose'
    },
    'Firebase': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
        name: 'Firebase'
    },
    'Hilt': {
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg',
        name: 'Hilt'
    }
};

// Function to render technology icons with animation
function renderTechIcons(technologies, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    // Remove duplicates while preserving order
    const uniqueTechnologies = [];
    const seen = new Set();
    
    technologies.forEach(tech => {
        // Handle 'HTML/CSS' by splitting it into separate technologies
        if (tech === 'HTML/CSS') {
            if (!seen.has('HTML')) {
                uniqueTechnologies.push('HTML');
                seen.add('HTML');
            }
            if (!seen.has('CSS')) {
                uniqueTechnologies.push('CSS');
                seen.add('CSS');
            }
        } else {
            // Normalize tech name for comparison (case-insensitive)
            const normalizedTech = tech.trim();
            if (!seen.has(normalizedTech)) {
                uniqueTechnologies.push(tech);
                seen.add(normalizedTech);
            }
        }
    });
    
    uniqueTechnologies.forEach((tech, index) => {
        const techData = techIcons[tech];
        if (!techData) {
            console.warn(`Technology icon not found for: ${tech}`);
            return;
        }
        
        const iconWrapper = document.createElement('div');
        iconWrapper.className = 'tech-icon-wrapper';
        iconWrapper.style.animationDelay = `${index * 0.1}s`;
        
        const iconImg = document.createElement('img');
        iconImg.src = techData.icon;
        iconImg.alt = techData.name;
        iconImg.className = 'tech-icon';
        iconImg.title = techData.name;
        iconImg.onerror = function() {
            // Fallback: create text-based icon
            iconWrapper.innerHTML = `<span class="tech-icon-fallback">${tech.substring(0, 2).toUpperCase()}</span>`;
        };
        
        iconWrapper.appendChild(iconImg);
        container.appendChild(iconWrapper);
        
        // Ensure icon stays visible after initial animation
        setTimeout(() => {
            iconWrapper.style.opacity = '1';
            iconWrapper.style.transform = 'scale(1) rotate(0deg)';
        }, 800 + (index * 100));
    });
}

// Load technology icons on page load
function loadProjectAssets() {
    // Wait for translations and currentLanguage to be available
    if (typeof translations === 'undefined' || typeof currentLanguage === 'undefined') {
        return;
    }

    const projectMappings = {
        'gearLog': 'gearLogIcons',
        'poolTracker': 'poolTrackerIcons',
        'tagline': 'taglineIcons',
        'ipcaSocial': 'ipcaSocialIcons',
        'discordGSM': 'discordGSMIcons',
        'fileConverter': 'fileConverterIcons',
        'chefNow': 'chefNowIcons',
        'steamBot': 'steamBotIcons'
    };
    
    Object.keys(projectMappings).forEach(projectId => {
        const projectData = translations[currentLanguage]?.projects?.[projectId];
        if (!projectData) return;
        
        const iconsContainerId = projectMappings[projectId];
        
        // Render technology icons
        if (projectData.technologies && projectData.technologies.length > 0) {
            renderTechIcons(projectData.technologies, iconsContainerId);
        }
    });
}

// Make loadProjectAssets available globally
window.loadProjectAssets = loadProjectAssets;

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Wait for translations to be loaded
    setTimeout(() => {
        if (typeof translations !== 'undefined' && typeof currentLanguage !== 'undefined') {
            loadProjectAssets();
        } else {
            // Try again after a longer delay
            setTimeout(() => {
                if (typeof translations !== 'undefined' && typeof currentLanguage !== 'undefined') {
                    loadProjectAssets();
                }
            }, 500);
        }
    }, 100);
});

// Re-load when language changes (will be called from script.js)
window.loadProjectAssetsOnLanguageChange = function() {
    setTimeout(() => {
        loadProjectAssets();
    }, 100);
};

