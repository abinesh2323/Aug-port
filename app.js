// Portfolio Application JavaScript - Fixed Version
class PortfolioApp {
    constructor() {
        this.currentPage = 'home';
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.particles = null;
        this.mouse = { x: 0, y: 0 };
        this.scrollY = 0;
        this.isThreeJSLoaded = false;
        
        this.init();
    }

    // Application Data
    data = {
        personalInfo: {
            name: "Abinesh K",
            role: "DevOps & Full Stack Engineer",
            tagline: "Building scalable cloud solutions and modern web applications",
            email: "abineshkalyan2002@gmail.com",
            phone: "+91 91594 47439",
            location: "Chennai, India",
            socialLinks: {
                github: "https://github.com/abineshk",
                linkedin: "https://linkedin.com/in/abineshk",
                portfolio: "#"
            }
        },
        skills: {
            languages: [
                { name: "Python", proficiency: 90, icon: "🐍" },
                { name: "Java", proficiency: 85, icon: "☕" },
                { name: "JavaScript", proficiency: 88, icon: "🟨" },
                { name: "C/C++", proficiency: 80, icon: "💻" },
                { name: "HTML", proficiency: 95, icon: "🌐" },
                { name: "CSS", proficiency: 90, icon: "🎨" },
                { name: "Shell Script", proficiency: 75, icon: "⚡" }
            ],
            frameworks: [
                { name: "React.js", proficiency: 90, icon: "⚛️" },
                { name: "Redux", proficiency: 80, icon: "🔄" },
                { name: "TailwindCSS", proficiency: 85, icon: "💨" },
                { name: "Django", proficiency: 85, icon: "🌶️" },
                { name: "Spring", proficiency: 80, icon: "🌱" },
                { name: "Figma", proficiency: 70, icon: "🎯" }
            ],
            tools: [
                { name: "Git", proficiency: 90, icon: "📚" },
                { name: "Docker", proficiency: 85, icon: "🐳" },
                { name: "AWS CLI", proficiency: 80, icon: "☁️" },
                { name: "Azure CLI", proficiency: 75, icon: "🔷" },
                { name: "Terraform", proficiency: 80, icon: "🏗️" },
                { name: "Ansible", proficiency: 75, icon: "🔧" },
                { name: "MySQL", proficiency: 85, icon: "🗄️" },
                { name: "Linux", proficiency: 85, icon: "🐧" }
            ],
            platforms: [
                { name: "AWS", proficiency: 85, icon: "☁️" },
                { name: "Azure", proficiency: 80, icon: "🔷" },
                { name: "GitHub", proficiency: 90, icon: "🐙" },
                { name: "WordPress", proficiency: 70, icon: "📝" },
                { name: "Cloudflare", proficiency: 75, icon: "🛡️" },
                { name: "NGINX", proficiency: 80, icon: "🔗" },
                { name: "Heroku", proficiency: 75, icon: "💜" }
            ]
        },
        education: [
            {
                institution: "Sri Sairam Engineering College",
                degree: "B.Tech - Information Technology",
                location: "Chennai, India",
                duration: "October 2020 - April 2024",
                score: "CGPA 8.1",
                type: "Bachelor's"
            },
            {
                institution: "Best Matriculation Higher Secondary School",
                degree: "Higher Secondary Education",
                location: "Sirkali, Tamil Nadu",
                duration: "June 2019 - March 2020",
                score: "70%",
                type: "Higher Secondary"
            },
            {
                institution: "SMH Matriculation School",
                degree: "Secondary Education",
                location: "Sirkali, Tamil Nadu",
                duration: "June 2017 - March 2018",
                score: "81%",
                type: "Secondary"
            }
        ],
        experience: [
            {
                company: "Besant Technologies",
                role: "Cloud & DevOps Trainee",
                location: "Chennai, India",
                duration: "August 2024 - January 2025",
                description: "Trained in AWS, Azure, Linux, Terraform, DevOps, and Python, gaining hands-on experience in cloud computing and automation. Developed and deployed cloud-based applications, optimizing performance and security.",
                technologies: ["AWS", "Azure", "Linux", "Terraform", "DevOps", "Python"]
            },
            {
                company: "Velozity Global Solutions",
                role: "Technical Content Writing & Web Development - Intern",
                location: "Chennai, India",
                duration: "October 2023 - November 2023",
                description: "Created technical documentation, blogs, and tutorials on web development. Collaborated with teams to improve UI/UX design and website performance.",
                technologies: ["Technical Writing", "Web Development", "UI/UX"]
            },
            {
                company: "ZRAE Global",
                role: "Web Developer - Intern",
                location: "Chennai, India",
                duration: "April 2023 - May 2023",
                description: "Developed and maintained responsive websites using React.js & Django. Optimized website performance, security, and SEO.",
                technologies: ["React.js", "Django", "SEO", "Web Security"]
            }
        ],
        projects: [
            {
                title: "Blockchain Based Counterfeit Goods Identification",
                category: "Blockchain",
                duration: "September 2023 - January 2024",
                description: "Developed a Solidity smart contract to verify product authenticity. Deployed on Ethereum, integrated with MetaMask & Truffle. Published in International Journal of Novel Research & Development.",
                technologies: ["Solidity", "Ethereum", "MetaMask", "Truffle", "Web3.js"],
                challenges: "Creating a decentralized system to prevent counterfeit goods in supply chain",
                solution: "Implemented blockchain-based verification using smart contracts and QR codes",
                impact: "Reduced counterfeit incidents by enabling transparent product authentication",
                links: {
                    github: "#",
                    demo: "#",
                    paper: "#"
                }
            },
            {
                title: "Docker Deploy with React App in AWS",
                category: "DevOps",
                duration: "October 2024 - November 2024",
                description: "Deployed a React app using Docker & AWS (EC2, S3, CloudFront). Configured CI/CD pipelines with Jenkins & Terraform for automation. Optimized container security & scalability.",
                technologies: ["Docker", "AWS", "EC2", "S3", "CloudFront", "Jenkins", "Terraform"],
                challenges: "Implementing scalable containerized deployment with automated CI/CD",
                solution: "Created Docker containers with multi-stage builds and AWS infrastructure as code",
                impact: "Reduced deployment time by 70% and improved application scalability",
                links: {
                    github: "#",
                    demo: "#"
                }
            }
        ],
        certifications: [
            {
                title: "Cloud Computing & Python",
                provider: "Besant Technologies",
                duration: "August 2024 - January 2025",
                description: "Hands-on with AWS services, CI/CD, Terraform, Docker, and Kubernetes",
                credentialUrl: "#",
                icon: "🎓"
            },
            {
                title: "IoT Certification",
                provider: "NPTEL (IIT Kharagpur)",
                duration: "July 2023 - October 2023",
                description: "Learned IoT architecture, sensor networks, and real-world applications",
                credentialUrl: "#",
                icon: "🌐"
            },
            {
                title: "Cloud Computing",
                provider: "NPTEL (IIT Kharagpur)",
                duration: "January 2023 - March 2023",
                description: "Covered virtualization, cloud models (IaaS, PaaS, SaaS), and AWS/Azure basics",
                credentialUrl: "#",
                icon: "☁️"
            },
            {
                title: "Web Development & Technologies",
                provider: "Udemy",
                duration: "2023",
                description: "Modern frontend & backend development, protocols, tools, and component-based UI",
                credentialUrl: "#",
                icon: "💻"
            },
            {
                title: "Linux (Kali) & Blockchain Development",
                provider: "Udemy",
                duration: "2023",
                description: "Hands-on with Kali Linux, penetration, smart contracts and ethical hacking tools",
                credentialUrl: "#",
                icon: "🔒"
            },
            {
                title: "Programming Languages",
                provider: "Udemy",
                duration: "2023",
                description: "Learned C, Python, Java, JavaScript, Solidity, HTML and CSS",
                credentialUrl: "#",
                icon: "👨‍💻"
            }
        ]
    };

    // Initialize the application
    init() {
        console.log('Initializing Portfolio App...');
        
        // Initialize in order
        this.initTheme();
        this.initNavigation();
        this.initEventListeners();
        
        // Initialize 3D background after a short delay to ensure DOM is ready
        setTimeout(() => {
            this.initThreeJS();
        }, 500);
        
        // Initialize animations with GSAP
        setTimeout(() => {
            this.initAnimations();
        }, 800);
        
        // Load page content
        this.loadSkills();
        this.loadEducation();
        this.loadExperience();
        this.loadProjects();
        this.loadCertifications();
        this.initContactForm();
        
        // Show initial page
        this.showPage(this.currentPage);
        
        console.log('Portfolio App initialized successfully');
    }

    // Theme Management - Fixed
    initTheme() {
        const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
        document.documentElement.setAttribute('data-color-scheme', savedTheme);
        this.updateThemeIcon(savedTheme);
        
        console.log('Theme initialized:', savedTheme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-color-scheme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        console.log('Toggling theme from', currentTheme, 'to', newTheme);
        
        document.documentElement.setAttribute('data-color-scheme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        this.updateThemeIcon(newTheme);
        
        // Update particles color if 3D background exists
        if (this.particles && this.particles.material) {
            const particleOpacity = newTheme === 'dark' ? 0.8 : 0.6;
            this.particles.material.opacity = particleOpacity;
        }
    }

    updateThemeIcon(theme) {
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    // Navigation - Fixed
    initNavigation() {
        console.log('Initializing navigation...');
        
        // Add click handlers to all navigation links
        const navLinks = document.querySelectorAll('[data-page]');
        console.log('Found navigation links:', navLinks.length);
        
        navLinks.forEach((link, index) => {
            const page = link.getAttribute('data-page');
            console.log(`Setting up nav link ${index + 1}:`, page);
            
            link.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Navigation clicked:', page);
                this.showPage(page);
            });
        });

        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const navMenu = document.getElementById('nav-menu');
        
        if (mobileMenuBtn && navMenu) {
            mobileMenuBtn.addEventListener('click', (e) => {
                e.preventDefault();
                navMenu.classList.toggle('active');
                mobileMenuBtn.classList.toggle('active');
                console.log('Mobile menu toggled');
            });
        }

        // Theme toggle - Fixed
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Theme toggle clicked');
                this.toggleTheme();
            });
        } else {
            console.error('Theme toggle button not found');
        }

        // Download resume
        const downloadBtn = document.getElementById('download-resume');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showToast('Resume download will be available soon!', 'info');
            });
        }
        
        console.log('Navigation initialized');
    }

    showPage(pageName) {
        console.log('Showing page:', pageName);
        
        // Hide all pages first
        const allPages = document.querySelectorAll('.page');
        allPages.forEach(page => {
            page.classList.remove('active');
            page.style.display = 'none';
        });

        // Show target page
        const targetPage = document.getElementById(`page-${pageName}`);
        if (targetPage) {
            console.log('Found target page:', targetPage.id);
            targetPage.style.display = 'block';
            
            // Small delay for smooth transition
            setTimeout(() => {
                targetPage.classList.add('active');
            }, 50);
        } else {
            console.error('Target page not found:', `page-${pageName}`);
            return;
        }

        // Update navigation active states
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
            
            if (link.getAttribute('data-page') === pageName) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            }
        });

        // Update current page
        this.currentPage = pageName;

        // Trigger page-specific animations after a delay
        setTimeout(() => {
            this.triggerPageAnimations(pageName);
        }, 200);
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        console.log('Page shown successfully:', pageName);
    }

    // Three.js 3D Background - Fixed with error handling
    initThreeJS() {
        console.log('Initializing Three.js background...');
        
        const container = document.getElementById('three-background');
        if (!container) {
            console.error('Three.js container not found');
            return;
        }

        try {
            // Check if THREE.js is loaded
            if (typeof THREE === 'undefined') {
                console.error('THREE.js not loaded, creating fallback background');
                this.createFallbackBackground();
                return;
            }

            // Scene setup
            this.scene = new THREE.Scene();
            this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
            
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            container.appendChild(this.renderer.domElement);

            // Create particles
            this.createParticles();

            // Position camera
            this.camera.position.z = 5;

            // Start animation loop
            this.animate();
            this.isThreeJSLoaded = true;

            console.log('Three.js initialized successfully');

        } catch (error) {
            console.error('Three.js initialization failed:', error);
            this.createFallbackBackground();
        }

        // Mouse movement
        document.addEventListener('mousemove', (event) => {
            this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        });

        // Scroll tracking
        window.addEventListener('scroll', () => {
            this.scrollY = window.pageYOffset;
        });

        // Handle resize
        window.addEventListener('resize', () => this.onWindowResize());
    }

    createFallbackBackground() {
        console.log('Creating CSS fallback background...');
        const container = document.getElementById('three-background');
        if (container) {
            container.innerHTML = `
                <div class="fallback-particles">
                    <div class="particle"></div>
                    <div class="particle"></div>
                    <div class="particle"></div>
                    <div class="particle"></div>
                    <div class="particle"></div>
                    <div class="particle"></div>
                </div>
            `;
            
            // Add CSS for fallback particles
            const style = document.createElement('style');
            style.textContent = `
                .fallback-particles {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    overflow: hidden;
                }
                .particle {
                    position: absolute;
                    width: 4px;
                    height: 4px;
                    background: var(--color-primary);
                    border-radius: 50%;
                    opacity: 0.6;
                    animation: float 6s ease-in-out infinite;
                }
                .particle:nth-child(1) { top: 20%; left: 20%; animation-delay: 0s; }
                .particle:nth-child(2) { top: 60%; left: 80%; animation-delay: 1s; }
                .particle:nth-child(3) { top: 80%; left: 30%; animation-delay: 2s; }
                .particle:nth-child(4) { top: 40%; left: 70%; animation-delay: 3s; }
                .particle:nth-child(5) { top: 70%; left: 10%; animation-delay: 4s; }
                .particle:nth-child(6) { top: 10%; left: 60%; animation-delay: 5s; }
                @keyframes float {
                    0%, 100% { transform: translateY(0px) translateX(0px); }
                    25% { transform: translateY(-20px) translateX(10px); }
                    50% { transform: translateY(-10px) translateX(-10px); }
                    75% { transform: translateY(-30px) translateX(5px); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    createParticles() {
        const particleCount = window.innerWidth < 768 ? 50 : 100;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 20;
            positions[i + 1] = (Math.random() - 0.5) * 20;
            positions[i + 2] = (Math.random() - 0.5) * 20;

            colors[i] = Math.random() * 0.5 + 0.5;
            colors[i + 1] = Math.random() * 0.8 + 0.2;
            colors[i + 2] = 1;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 2,
            vertexColors: true,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }

    animate() {
        if (!this.isThreeJSLoaded || !this.renderer) return;
        
        requestAnimationFrame(() => this.animate());

        if (this.particles) {
            this.particles.rotation.x += 0.001;
            this.particles.rotation.y += 0.002;

            // Mouse interaction
            this.particles.rotation.x += this.mouse.y * 0.001;
            this.particles.rotation.y += this.mouse.x * 0.001;

            // Scroll interaction
            this.particles.position.y = this.scrollY * 0.001;
        }

        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        if (!this.isThreeJSLoaded || !this.camera || !this.renderer) return;
        
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    // Page Animations - Fixed
    initAnimations() {
        console.log('Initializing animations...');
        
        // Check if GSAP is loaded
        if (typeof gsap === 'undefined') {
            console.error('GSAP not loaded, skipping complex animations');
            return;
        }

        try {
            // Register ScrollTrigger if available
            if (gsap.registerPlugin && typeof ScrollTrigger !== 'undefined') {
                gsap.registerPlugin(ScrollTrigger);
            }

            // Hero animations
            const heroTimeline = gsap.timeline();
            heroTimeline
                .from('.hero-greeting', { duration: 0.8, y: 50, opacity: 0, ease: 'power2.out', delay: 0.2 })
                .from('.hero-name', { duration: 1, y: 80, opacity: 0, ease: 'power2.out' }, '-=0.4')
                .from('.hero-role', { duration: 0.8, y: 30, opacity: 0, ease: 'power2.out' }, '-=0.6')
                .from('.hero-tagline', { duration: 0.8, y: 30, opacity: 0, ease: 'power2.out' }, '-=0.4')
                .from('.hero-actions .btn', { duration: 0.6, y: 30, opacity: 0, stagger: 0.1, ease: 'power2.out' }, '-=0.4')
                .from('.hero-socials .social-link', { duration: 0.6, y: 30, opacity: 0, stagger: 0.1, ease: 'power2.out' }, '-=0.4');
                
            console.log('GSAP animations initialized');
        } catch (error) {
            console.error('Error initializing animations:', error);
        }
    }

    triggerPageAnimations(pageName) {
        console.log('Triggering animations for page:', pageName);
        
        if (typeof gsap === 'undefined') {
            console.log('GSAP not available, using CSS animations');
            return;
        }

        try {
            switch (pageName) {
                case 'skills':
                    this.animateSkills();
                    break;
                case 'education':
                    this.animateTimeline('education');
                    break;
                case 'experience':
                    this.animateTimeline('experience');
                    break;
                case 'projects':
                    this.animateProjects();
                    break;
                case 'certifications':
                    this.animateCertifications();
                    break;
                case 'contact':
                    this.animateContact();
                    break;
            }
        } catch (error) {
            console.error('Animation error:', error);
        }
    }

    animateSkills() {
        if (typeof gsap === 'undefined') return;
        
        gsap.from('.skill-card', { 
            duration: 0.6, 
            y: 50, 
            opacity: 0, 
            stagger: 0.1, 
            ease: 'power2.out' 
        });

        // Animate proficiency bars
        setTimeout(() => {
            document.querySelectorAll('.proficiency-fill').forEach(fill => {
                const proficiency = fill.getAttribute('data-proficiency') || '0';
                fill.style.width = proficiency + '%';
            });
        }, 500);
    }

    animateTimeline(type) {
        const timelineLine = document.getElementById(`${type}-timeline-line`);
        const timelineItems = document.querySelectorAll(`#${type}-timeline .timeline-item`);

        if (timelineLine) {
            timelineLine.classList.add('animate');
        }

        timelineItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('animate');
            }, index * 200);
        });
    }

    animateProjects() {
        if (typeof gsap === 'undefined') return;
        
        gsap.from('.project-card', { 
            duration: 0.8, 
            y: 60, 
            opacity: 0, 
            stagger: 0.2, 
            ease: 'power2.out' 
        });
    }

    animateCertifications() {
        if (typeof gsap === 'undefined') return;
        
        gsap.from('.cert-card', { 
            duration: 0.6, 
            scale: 0.8, 
            opacity: 0, 
            stagger: 0.15, 
            ease: 'back.out(1.7)' 
        });
    }

    animateContact() {
        if (typeof gsap === 'undefined') return;
        
        gsap.from('.contact-form-section', { 
            duration: 0.8, 
            x: -50, 
            opacity: 0, 
            ease: 'power2.out' 
        });
        gsap.from('.contact-info-section', { 
            duration: 0.8, 
            x: 50, 
            opacity: 0, 
            ease: 'power2.out',
            delay: 0.2 
        });
    }

    // Load Skills
    loadSkills() {
        const container = document.getElementById('skills-container');
        if (!container) return;

        let allSkills = [];
        Object.entries(this.data.skills).forEach(([category, skills]) => {
            skills.forEach(skill => {
                allSkills.push({ ...skill, category });
            });
        });

        this.renderSkills(allSkills, 'all');
        this.initSkillsFilter(allSkills);
    }

    renderSkills(skills, activeFilter) {
        const container = document.getElementById('skills-container');
        if (!container) return;
        
        container.innerHTML = '';

        skills.forEach(skill => {
            if (activeFilter === 'all' || skill.category === activeFilter) {
                const skillCard = document.createElement('div');
                skillCard.className = 'skill-card glass-card';
                skillCard.innerHTML = `
                    <div class="skill-icon">${skill.icon}</div>
                    <h3 class="skill-name">${skill.name}</h3>
                    <div class="skill-proficiency">
                        <div class="proficiency-bar">
                            <div class="proficiency-fill" data-proficiency="${skill.proficiency}"></div>
                        </div>
                        <span class="proficiency-text">${skill.proficiency}%</span>
                    </div>
                `;
                container.appendChild(skillCard);
            }
        });
    }

    initSkillsFilter(allSkills) {
        const filters = document.querySelectorAll('.skill-filter');
        filters.forEach(filter => {
            filter.addEventListener('click', () => {
                // Update active filter
                filters.forEach(f => f.classList.remove('active'));
                filter.classList.add('active');

                // Filter skills
                const filterValue = filter.getAttribute('data-filter');
                this.renderSkills(allSkills, filterValue);
                
                // Re-animate
                setTimeout(() => this.animateSkills(), 100);
            });
        });
    }

    // Load Education
    loadEducation() {
        const container = document.getElementById('education-timeline');
        if (!container) return;

        container.innerHTML = '';
        this.data.education.forEach((edu, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-node"></div>
                <div class="timeline-card glass-card">
                    <h3 class="timeline-title">${edu.degree}</h3>
                    <p class="timeline-subtitle">${edu.institution}</p>
                    <p class="timeline-duration">${edu.duration}</p>
                    <p class="timeline-description">
                        <strong>Score:</strong> ${edu.score}<br>
                        <strong>Location:</strong> ${edu.location}
                    </p>
                </div>
            `;
            container.appendChild(timelineItem);
        });
    }

    // Load Experience
    loadExperience() {
        const container = document.getElementById('experience-timeline');
        if (!container) return;

        container.innerHTML = '';
        this.data.experience.forEach((exp, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-node"></div>
                <div class="timeline-card glass-card">
                    <h3 class="timeline-title">${exp.role}</h3>
                    <p class="timeline-subtitle">${exp.company}</p>
                    <p class="timeline-duration">${exp.duration}</p>
                    <p class="timeline-description">${exp.description}</p>
                    <div class="tech-badges">
                        ${exp.technologies.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                    </div>
                </div>
            `;
            container.appendChild(timelineItem);
        });
    }

    // Load Projects
    loadProjects() {
        const container = document.getElementById('projects-grid');
        if (!container) return;

        this.renderProjects(this.data.projects, 'all');
        this.initProjectsFilter();
    }

    renderProjects(projects, activeFilter) {
        const container = document.getElementById('projects-grid');
        if (!container) return;
        
        container.innerHTML = '';

        projects.forEach(project => {
            if (activeFilter === 'all' || project.category === activeFilter) {
                const projectCard = document.createElement('div');
                projectCard.className = 'project-card glass-card';
                projectCard.innerHTML = `
                    <div class="project-header">
                        <div>
                            <h3 class="project-title">${project.title}</h3>
                            <span class="project-category">${project.category}</span>
                        </div>
                    </div>
                    <p class="project-description">${project.description}</p>
                    <div class="tech-badges">
                        ${project.technologies.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${project.links.github}" class="project-link" target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                        <a href="${project.links.demo}" class="project-link" target="_blank" rel="noopener noreferrer">
                            Live Demo
                        </a>
                        ${project.links.paper ? `<a href="${project.links.paper}" class="project-link" target="_blank" rel="noopener noreferrer">Research Paper</a>` : ''}
                    </div>
                `;
                container.appendChild(projectCard);
            }
        });
    }

    initProjectsFilter() {
        const filters = document.querySelectorAll('.project-filter');
        filters.forEach(filter => {
            filter.addEventListener('click', () => {
                // Update active filter
                filters.forEach(f => f.classList.remove('active'));
                filter.classList.add('active');

                // Filter projects
                const filterValue = filter.getAttribute('data-filter');
                this.renderProjects(this.data.projects, filterValue);
                
                // Re-animate
                setTimeout(() => this.animateProjects(), 100);
            });
        });
    }

    // Load Certifications
    loadCertifications() {
        const container = document.getElementById('certifications-grid');
        if (!container) return;

        container.innerHTML = '';
        this.data.certifications.forEach(cert => {
            const certCard = document.createElement('div');
            certCard.className = 'cert-card';
            certCard.innerHTML = `
                <div class="cert-card-inner">
                    <div class="cert-card-front glass-card">
                        <div class="cert-logo">${cert.icon}</div>
                        <h3 class="cert-title">${cert.title}</h3>
                        <p class="cert-provider">${cert.provider}</p>
                        <p class="cert-duration">${cert.duration}</p>
                    </div>
                    <div class="cert-card-back glass-card">
                        <p class="cert-description">${cert.description}</p>
                        <a href="${cert.credentialUrl}" class="cert-link" target="_blank" rel="noopener noreferrer">
                            View Credential
                        </a>
                    </div>
                </div>
            `;
            container.appendChild(certCard);
        });
    }

    // Contact Form
    initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            if (this.validateForm(data)) {
                await this.submitForm(data);
            }
        });
    }

    validateForm(data) {
        const errors = {};
        
        if (!data.name.trim()) {
            errors.name = 'Name is required';
        }
        
        if (!data.email.trim()) {
            errors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            errors.email = 'Please enter a valid email address';
        }
        
        if (!data.message.trim()) {
            errors.message = 'Message is required';
        }

        // Display errors
        Object.keys(errors).forEach(field => {
            const errorElement = document.getElementById(`${field}-error`);
            if (errorElement) {
                errorElement.textContent = errors[field];
                errorElement.classList.add('show');
            }
        });

        // Clear errors for valid fields
        ['name', 'email', 'message'].forEach(field => {
            if (!errors[field]) {
                const errorElement = document.getElementById(`${field}-error`);
                if (errorElement) {
                    errorElement.classList.remove('show');
                }
            }
        });

        return Object.keys(errors).length === 0;
    }

    async submitForm(data) {
        const submitBtn = document.querySelector('#contact-form button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');

        // Show loading state
        btnText.classList.add('hidden');
        btnLoader.classList.remove('hidden');
        submitBtn.disabled = true;

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Show success message
            this.showToast('Message sent successfully! I\'ll get back to you soon.', 'success');
            
            // Reset form
            document.getElementById('contact-form').reset();
            
        } catch (error) {
            this.showToast('Failed to send message. Please try again.', 'error');
        } finally {
            // Reset button state
            btnText.classList.remove('hidden');
            btnLoader.classList.add('hidden');
            submitBtn.disabled = false;
        }
    }

    // Toast Notifications
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        container.appendChild(toast);
        
        // Show toast
        setTimeout(() => toast.classList.add('show'), 100);
        
        // Remove toast after 5 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (container.contains(toast)) {
                    container.removeChild(toast);
                }
            }, 300);
        }, 5000);
    }

    // Event Listeners
    initEventListeners() {
        console.log('Initializing event listeners...');
        
        // Handle reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.documentElement.style.setProperty('--animation-speed', '0.01s');
            console.log('Reduced motion detected');
        }
        
        // Page visibility change
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                console.log('Page hidden - pausing animations');
            } else {
                console.log('Page visible - resuming animations');
            }
        });
        
        console.log('Event listeners initialized');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, starting Portfolio App...');
    new PortfolioApp();
});

// Additional safety check for delayed initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('Delayed DOM loaded, starting Portfolio App...');
        new PortfolioApp();
    });
} else if (document.readyState === 'complete') {
    console.log('Document already loaded, starting Portfolio App immediately...');
    new PortfolioApp();
}