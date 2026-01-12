// Translations for the portfolio website
const translations = {
    pt: {
        // Navigation
        nav: {
            home: 'Início',
            about: 'Sobre',
            projects: 'Projetos',
            contact: 'Contacto',
            cv: 'CV'
        },
        // Hero Section
        hero: {
            greeting: 'Olá, eu sou',
            title: 'Ricardo Guimarães',
            subtitle: 'Backend Developer & Estudante de Engenharia em Sistemas Informáticos',
            description: 'Especializado em desenvolvimento backend, automação e integração de sistemas. Trabalhando com tecnologias modernas para criar soluções eficientes e escaláveis.',
            buttonProjects: 'Ver Projetos',
            buttonCV: 'Descarregar CV',
            scroll: 'Scroll'
        },
        // About Section
        about: {
            title: 'Sobre Mim',
            intro: 'Estudante de Engenharia em Sistemas Informáticos com experiência prática em desenvolvimento backend, automação e integração de sistemas.',
            paragraph: 'Com fortes competências em Shell Scripting, integração de APIs e monitorização, suporte técnico, análise de dados e documentação técnica. Experiência comprovada trabalhando com equipas multidisciplinares, com foco na resolução de problemas e melhoria contínua.',
            skills: {
                backend: {
                    title: 'Backend Development',
                    items: [
                        'Bash / Shell Scripting',
                        'API integration',
                        'Script automation'
                    ]
                },
                devops: {
                    title: 'Automation & DevOps',
                    items: [
                        'Process automation',
                        'System monitoring',
                        'Linux (advanced)'
                    ]
                },
                support: {
                    title: 'Support & Documentation',
                    items: [
                        'Technical support',
                        'Documentation',
                        'Troubleshooting'
                    ]
                }
            },
            experience: {
                title: 'Experiência Profissional',
                backendDeveloper: {
                    title: 'Backend Developer',
                    company: 'Discord GSM, Braga',
                    period: 'Jan 2024 - Presente'
                },
                consultant: {
                    title: 'Managed Services Consultant',
                    company: 'Mobileum, Braga',
                    period: 'Fev 2022 - Nov 2022'
                }
            },
            education: {
                title: 'Educação',
                degree: {
                    title: 'Licenciatura em Engenharia em Sistemas Informáticos',
                    institution: 'IPCA',
                    period: '3º Ano em curso'
                }
            }
        },
        // Projects Section
        projects: {
            title: 'Meus Projetos',
            subtitle: 'Alguns dos meus projetos desenvolvidos',
            poolTracker: {
                name: 'Pool Tracker',
                description: 'Sistema de tracking desenvolvido no contexto académico.',
                badge: 'Academic',
                fullDescription: 'Sistema completo de tracking desenvolvido como projeto académico, focado em rastreamento e gestão de dados em tempo real.',
                implemented: [
                    'Sistema de tracking em tempo real',
                    'Interface de gestão de dados',
                    'Armazenamento e processamento de métricas',
                    'Sistema de relatórios e visualização'
                ],
                technologies: ['C#', 'ASP.NET Core', 'PostgreSQL', 'React', 'TypeScript', 'TailwindCSS'],
                highlights: [
                    'Desenvolvimento completo do sistema desde o início',
                    'Integração de base de dados para armazenamento eficiente',
                    'Interface intuitiva para gestão de dados'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/ISI-TP2-PoolTracker'
            },
            tagline: {
                name: 'Tagline',
                description: 'Aplicação Android para gerir lista pessoal de filmes e séries.',
                badge: 'Project',
                fullDescription: 'Aplicação Android moderna para gerir a tua lista pessoal de filmes e séries que queres assistir. Pesquisa qualquer título, vê a classificação, descobre onde está disponível para streaming e guarda na tua lista para nunca mais esqueceres!',
                implemented: [
                    'Autenticação com Firebase (Login, registo e recuperação de password)',
                    'Pesquisa de filmes e séries por título usando API TMDB',
                    'Visualização de classificações e onde assistir (Netflix, HBO, Disney+, etc.)',
                    'Sistema de lista pessoal para guardar títulos',
                    'Filtros por filmes, séries ou já vistos',
                    'Histórico de pesquisas e cache local com Room Database'
                ],
                technologies: ['Kotlin', 'Android', 'Firebase'],
                highlights: [
                    'Interface moderna e intuitiva com Jetpack Compose',
                    'Integração completa com API TMDB',
                    'Autenticação segura com Firebase',
                    'Cache local para carregamento mais rápido'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/tagline'
            },
            gearLog: {
                name: 'GearLog',
                description: 'Sistema de registo e gestão de equipamentos.',
                badge: 'Project',
                fullDescription: 'Sistema completo de gestão de equipamentos que permite registar, monitorizar e gerir inventário de forma eficiente.',
                implemented: [
                    'Sistema de registo de equipamentos',
                    'Gestão de inventário em tempo real',
                    'Sistema de notificações e alertas',
                    'Relatórios e estatísticas de utilização'
                ],
                technologies: ['PHP', 'Laravel', 'React', 'MySQL', 'JavaScript'],
                highlights: [
                    'Sistema completo de gestão de inventário',
                    'Interface intuitiva para gestão de equipamentos',
                    'Sistema de alertas para manutenção e controlo'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/GearLog'
            },
            chefNow: {
                name: 'ChefNow',
                description: 'Aplicação Android moderna para consulta de receitas.',
                badge: 'Project',
                fullDescription: 'Aplicação Android moderna para explorar receitas de forma simples e intuitiva. Consome dados de uma API externa de receitas e apresenta-os com uma interface moderna usando um tema verde suave, aludindo a alimentação saudável. Projeto académico desenvolvido para demonstrar competências em desenvolvimento Android nativo com Clean Architecture.',
                implemented: [
                    'Pesquisa de receitas por nome ou ingredientes',
                    'Filtros por categoria (doce, salgado, agridoce)',
                    'Carrossel de receitas em destaque',
                    'Detalhes completos com ingredientes formatados e modo de preparo passo a passo',
                    'Tema claro/escuro com suporte ao modo de cor do sistema',
                    'Interface responsiva com estados de loading'
                ],
                technologies: ['Kotlin', 'Android'],
                highlights: [
                    'Arquitetura limpa (Clean Architecture)',
                    'Interface moderna com Jetpack Compose',
                    'Tema personalizado verde suave',
                    'Carregamento rápido e eficiente'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/Chefnow'
            },
            ipcaSocial: {
                name: 'IPCA Social Stock',
                description: 'Plataforma social desenvolvida no contexto académico.',
                badge: 'Academic',
                fullDescription: 'Plataforma social desenvolvida para a comunidade académica do IPCA, permitindo partilha de recursos, eventos e interação entre estudantes.',
                implemented: [
                    'Sistema de perfis de utilizadores',
                    'Feed de atividades e publicações',
                    'Sistema de partilha de recursos educacionais',
                    'Gestão de eventos e grupos'
                ],
                technologies: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Socket.io'],
                highlights: [
                    'Plataforma social completa para comunidade académica',
                    'Sistema de tempo real para interações',
                    'Foco na partilha de recursos educacionais'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/ipca-social-stock'
            },
            steamBot: {
                name: 'Steam Promo Bot',
                description: 'Bot automatizado para promoções da Steam.',
                badge: 'Automation',
                fullDescription: 'Bot automatizado desenvolvido para monitorizar e notificar sobre promoções e descontos na plataforma Steam, utilizando web scraping e automação.',
                implemented: [
                    'Monitorização automática de promoções',
                    'Sistema de notificações em tempo real',
                    'Web scraping da plataforma Steam',
                    'Filtros personalizados para pesquisa'
                ],
                technologies: ['Python', 'Selenium'],
                highlights: [
                    'Automação completa de monitorização',
                    'Sistema de notificações inteligente',
                    'Integração eficiente com Discord e Steam'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/steam-promo-bot'
            },
            fileConverter: {
                name: 'File Converter App',
                description: 'Aplicação de conversão de ficheiros com várias funcionalidades extras.',
                badge: 'Application',
                fullDescription: 'Aplicação desktop completa para conversão de ficheiros entre vários formatos, com funcionalidades avançadas e interface intuitiva.',
                implemented: [
                    'Conversão entre múltiplos formatos de ficheiro',
                    'Processamento em lote de ficheiros',
                    'Preview de ficheiros antes da conversão',
                    'Sistema de configurações avançadas'
                ],
                technologies: ['Python', 'FFmpeg'],
                highlights: [
                    'Suporte para múltiplos formatos de ficheiro',
                    'Processamento eficiente em lote',
                    'Interface gráfica intuitiva e moderna'
                ],
                githubUrl: null
            },
            discordGSM: {
                name: 'Discord GSM',
                description: 'Contribuição para o projeto GameServerMonitor.',
                badge: 'Contribution',
                fullDescription: 'Contribuição ativa para o projeto open-source GameServerMonitor, incluindo desenvolvimento de integrações e melhorias de funcionalidades.',
                implemented: [
                    'Desenvolvimento de integrações para novos jogos',
                    'Melhorias no sistema de monitorização',
                    'Correção de bugs e otimizações',
                    'Documentação técnica e testes'
                ],
                technologies: ['Python', 'Flask', 'Docker', 'MongoDB', 'PostgreSQL'],
                highlights: [
                    'Contribuição significativa para projeto open-source',
                    'Desenvolvimento de integrações complexas',
                    'Trabalho colaborativo com comunidade internacional'
                ],
                githubUrl: 'https://github.com/DiscordGSM/GameServerMonitor'
            },
            viewGitHub: 'Ver no GitHub →',
            viewDetails: 'Ver Detalhes →',
            modal: {
                close: 'Fechar',
                implemented: 'O que foi implementado',
                technologies: 'Tecnologias Utilizadas',
                highlights: 'Pontos mais Interessantes',
                githubLink: 'Ver no GitHub',
                projectDetails: 'Detalhes do Projeto'
            }
        },
        // Contact Section
        contact: {
            title: 'Contacto',
            subtitle: 'Entre em contacto comigo',
            location: {
                label: 'Localização',
                value: 'Braga, Portugal'
            },
            phone: {
                label: 'Telefone',
                value: '+351 930 534 842'
            },
            email: {
                label: 'Email',
                value: 'ricardoguimaraes.info@gmail.com'
            },
            cta: {
                title: 'Vamos Trabalhar Juntos?',
                description: 'Estou sempre aberto a novas oportunidades e projetos interessantes.',
                sendEmail: 'Enviar Email',
                downloadCV: 'Descarregar CV'
            }
        },
        // Footer
        footer: {
            copyright: '© 2024 Ricardo Guimarães. Todos os direitos reservados.'
        },
        // CV Download
        cv: {
            alert: 'Por favor, configure o link do CV no ficheiro script.js\n\nSubstitua SEU_FILE_ID_AQUI pelo ID do seu ficheiro no Google Drive.',
            prompt: 'Por favor, insira o link direto do seu CV no Google Drive:'
        }
    },
    en: {
        // Navigation
        nav: {
            home: 'Home',
            about: 'About',
            projects: 'Projects',
            contact: 'Contact',
            cv: 'CV'
        },
        // Hero Section
        hero: {
            greeting: 'Hi, I am',
            title: 'Ricardo Guimarães',
            subtitle: 'Backend Developer & Information Systems Engineering Student',
            description: 'Specialized in backend development, automation, and systems integration. Working with modern technologies to create efficient and scalable solutions.',
            buttonProjects: 'View Projects',
            buttonCV: 'Download CV',
            scroll: 'Scroll'
        },
        // About Section
        about: {
            title: 'About Me',
            intro: 'Information Systems Engineering student with practical experience in backend development, automation, and systems integration.',
            paragraph: 'Strong skills in Shell Scripting, API integration and monitoring, technical support, data analysis, and technical documentation. Proven experience working with multidisciplinary teams, with focus on problem-solving and continuous improvement.',
            skills: {
                backend: {
                    title: 'Backend Development',
                    items: [
                        'Bash / Shell Scripting',
                        'API integration',
                        'Script automation'
                    ]
                },
                devops: {
                    title: 'Automation & DevOps',
                    items: [
                        'Process automation',
                        'System monitoring',
                        'Linux (advanced)'
                    ]
                },
                support: {
                    title: 'Support & Documentation',
                    items: [
                        'Technical support',
                        'Documentation',
                        'Troubleshooting'
                    ]
                }
            },
            experience: {
                title: 'Professional Experience',
                backendDeveloper: {
                    title: 'Backend Developer',
                    company: 'Discord GSM, Braga',
                    period: 'Jan 2024 - Present'
                },
                consultant: {
                    title: 'Managed Services Consultant',
                    company: 'Mobileum, Braga',
                    period: 'Feb 2022 - Nov 2022'
                }
            },
            education: {
                title: 'Education',
                degree: {
                    title: 'Bachelor\'s Degree in Information Systems Engineering',
                    institution: 'IPCA',
                    period: '3rd Year in progress'
                }
            }
        },
        // Projects Section
        projects: {
            title: 'My Projects',
            subtitle: 'Some of my developed projects',
            poolTracker: {
                name: 'Pool Tracker',
                description: 'Tracking system developed in an academic context.',
                badge: 'Academic',
                fullDescription: 'Complete tracking system developed as an academic project, focused on real-time tracking and data management.',
                implemented: [
                    'Real-time tracking system',
                    'Data management interface',
                    'Metrics storage and processing',
                    'Reporting and visualization system'
                ],
                technologies: ['C#', 'ASP.NET Core', 'PostgreSQL', 'React', 'TypeScript', 'TailwindCSS'],
                highlights: [
                    'Complete system development from scratch',
                    'Database integration for efficient storage',
                    'Intuitive interface for data management'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/ISI-TP2-PoolTracker'
            },
            tagline: {
                name: 'Tagline',
                description: 'Android application to manage your personal list of movies and series.',
                badge: 'Project',
                fullDescription: 'Modern Android application to manage your personal list of movies and series you want to watch. Search any title, see the rating, discover where it\'s available for streaming, and save it to your list so you never forget!',
                implemented: [
                    'Firebase authentication (Login, registration and password recovery)',
                    'Search movies and series by title using TMDB API',
                    'View ratings and where to watch (Netflix, HBO, Disney+, etc.)',
                    'Personal list system to save titles',
                    'Filters by movies, series or already watched',
                    'Search history and local cache with Room Database'
                ],
                technologies: ['Kotlin', 'Android', 'Firebase'],
                highlights: [
                    'Modern and intuitive interface with Jetpack Compose',
                    'Complete integration with TMDB API',
                    'Secure authentication with Firebase',
                    'Local cache for faster loading'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/tagline'
            },
            gearLog: {
                name: 'GearLog',
                description: 'Equipment registration and management system.',
                badge: 'Project',
                fullDescription: 'Complete equipment management system that allows registering, monitoring and managing inventory efficiently.',
                implemented: [
                    'Equipment registration system',
                    'Real-time inventory management',
                    'Notifications and alerts system',
                    'Usage reports and statistics'
                ],
                technologies: ['PHP', 'Laravel', 'React', 'MySQL', 'JavaScript'],
                highlights: [
                    'Complete inventory management system',
                    'Intuitive interface for equipment management',
                    'Alert system for maintenance and control'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/GearLog'
            },
            chefNow: {
                name: 'ChefNow',
                description: 'Modern Android application for recipe consultation.',
                badge: 'Project',
                fullDescription: 'Modern Android application to explore recipes simply and intuitively. Consumes data from an external recipe API and presents it with a modern interface using a soft green theme, hinting at healthy eating. Academic project developed to demonstrate competencies in native Android development with Clean Architecture.',
                implemented: [
                    'Recipe search by name or ingredients',
                    'Category filters (sweet, savory, sour)',
                    'Featured recipes carousel',
                    'Complete details with formatted ingredients and step-by-step preparation mode',
                    'Light/dark theme with system color mode support',
                    'Responsive interface with loading states'
                ],
                technologies: ['Kotlin', 'Android'],
                highlights: [
                    'Clean Architecture',
                    'Modern interface with Jetpack Compose',
                    'Custom soft green theme',
                    'Fast and efficient loading'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/Chefnow'
            },
            ipcaSocial: {
                name: 'IPCA Social Stock',
                description: 'Social platform developed in an academic context.',
                badge: 'Academic',
                fullDescription: 'Social platform developed for the IPCA academic community, allowing resource sharing, events and interaction between students.',
                implemented: [
                    'User profile system',
                    'Activity feed and posts',
                    'Educational resource sharing system',
                    'Events and groups management'
                ],
                technologies: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Socket.io'],
                highlights: [
                    'Complete social platform for academic community',
                    'Real-time system for interactions',
                    'Focus on educational resource sharing'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/ipca-social-stock'
            },
            steamBot: {
                name: 'Steam Promo Bot',
                description: 'Automated bot for Steam promotions.',
                badge: 'Automation',
                fullDescription: 'Automated bot developed to monitor and notify about promotions and discounts on the Steam platform, using web scraping and automation.',
                implemented: [
                    'Automatic promotion monitoring',
                    'Real-time notification system',
                    'Web scraping of Steam platform',
                    'Custom filters for search'
                ],
                technologies: ['Python', 'Selenium'],
                highlights: [
                    'Complete monitoring automation',
                    'Intelligent notification system',
                    'Efficient integration with Discord and Steam'
                ],
                githubUrl: 'https://github.com/ricardoguimaraes2021/steam-promo-bot'
            },
            fileConverter: {
                name: 'File Converter App',
                description: 'File conversion application with several extra features.',
                badge: 'Application',
                fullDescription: 'Complete desktop application for converting files between various formats, with advanced features and intuitive interface.',
                implemented: [
                    'Conversion between multiple file formats',
                    'Batch file processing',
                    'File preview before conversion',
                    'Advanced settings system'
                ],
                technologies: ['Python', 'FFmpeg'],
                highlights: [
                    'Support for multiple file formats',
                    'Efficient batch processing',
                    'Intuitive and modern graphical interface'
                ],
                githubUrl: null
            },
            discordGSM: {
                name: 'Discord GSM',
                description: 'Contribution to the GameServerMonitor project.',
                badge: 'Contribution',
                fullDescription: 'Active contribution to the open-source GameServerMonitor project, including development of integrations and feature improvements.',
                implemented: [
                    'Development of integrations for new games',
                    'Monitoring system improvements',
                    'Bug fixes and optimizations',
                    'Technical documentation and testing'
                ],
                technologies: ['Python', 'Flask', 'Docker', 'MongoDB', 'PostgreSQL'],
                highlights: [
                    'Significant contribution to open-source project',
                    'Development of complex integrations',
                    'Collaborative work with international community'
                ],
                githubUrl: 'https://github.com/DiscordGSM/GameServerMonitor'
            },
            viewGitHub: 'View on GitHub →',
            viewDetails: 'View Details →',
            modal: {
                close: 'Close',
                implemented: 'What was implemented',
                technologies: 'Technologies Used',
                highlights: 'Key Highlights',
                githubLink: 'View on GitHub',
                projectDetails: 'Project Details'
            }
        },
        // Contact Section
        contact: {
            title: 'Contact',
            subtitle: 'Get in touch with me',
            location: {
                label: 'Location',
                value: 'Braga, Portugal'
            },
            phone: {
                label: 'Phone',
                value: '+351 930 534 842'
            },
            email: {
                label: 'Email',
                value: 'ricardoguimaraes.info@gmail.com'
            },
            cta: {
                title: 'Let\'s Work Together?',
                description: 'I\'m always open to new opportunities and interesting projects.',
                sendEmail: 'Send Email',
                downloadCV: 'Download CV'
            }
        },
        // Footer
        footer: {
            copyright: '© 2024 Ricardo Guimarães. All rights reserved.'
        },
        // CV Download
        cv: {
            alert: 'Please configure the CV link in the script.js file\n\nReplace SEU_FILE_ID_AQUI with your file ID from Google Drive.',
            prompt: 'Please enter the direct link to your CV on Google Drive:'
        }
    }
};

