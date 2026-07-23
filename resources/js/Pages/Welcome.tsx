import { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import {
    Mail,
    Phone,
    ArrowRight,
    ExternalLink,
    Code,
    Server,
    Database,
    Menu,
    X,
    Send,
    CheckCircle,
    MapPin,
    Briefcase,
    Globe,
    Cpu,
    MessageSquare,
    Terminal
} from 'lucide-react';

const Github = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

export default function Welcome() {
    const [activeSection, setActiveSection] = useState('home');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [scrollProgress, setScrollProgress] = useState(0);
    const [stars, setStars] = useState<{ id: number; top: string; left: string; size: string; delay: string; duration: string }[]>([]);

    // Generate stars only on mount (client-side)
    useEffect(() => {
        const generatedStars = Array.from({ length: 110 }).map((_, i) => ({
            id: i,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            size: Math.random() > 0.85 ? 'w-1.5 h-1.5 bg-indigo-200/90' : Math.random() > 0.5 ? 'w-1 h-1 bg-white/80' : 'w-[1.5px] h-[1.5px] bg-white/60',
            delay: `${Math.random() * 6}s`,
            duration: `${4 + Math.random() * 5}s`
        }));
        setStars(generatedStars);
    }, []);

    // Smooth scroll handler
    const scrollToSection = (id: string) => {
        setMobileMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveSection(id);
        }
    };

    // Track scroll events
    useEffect(() => {
        const handleScroll = () => {
            // Scroll Progress
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (totalHeight > 0) {
                setScrollProgress((window.scrollY / totalHeight) * 100);
            }

            // Active Section
            const sections = ['home', 'projects', 'skills', 'contact'];
            const scrollPosition = window.scrollY + 200;

            for (const section of sections) {
                const el = document.getElementById(section);
                if (el) {
                    const top = el.offsetTop;
                    const height = el.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.name && formData.email && formData.message) {
            setFormSubmitted(true);
            setTimeout(() => {
                setFormSubmitted(false);
                setFormData({ name: '', email: '', message: '' });
            }, 4000);
        }
    };

    const projects = [
        {
            title: "Alumni-QCU-Website",
            description: "A web portal designed for the Quezon City University Alumni Association. Facilitates graduate networking, records management, feedback systems, and university announcements.",
            tech: ["PHP", "Tailwind CSS", "HTML5", "MySQL"],
            category: "Web Application",
            role: "Fullstack Developer",
            github: "https://github.com/KokoDec/Alumni-QCU-Website",
            live: ""
        },
        {
            title: "JCAC-CHURCH-Website",
            description: "An informational and community website for JCAC Church, providing schedule management, sermon logging, ministry descriptions, and announcements updates.",
            tech: ["PHP", "Tailwind CSS", "HTML5", "MySQL"],
            category: "Web Application",
            role: "Fullstack Developer",
            github: "https://github.com/KokoDec/JCAC-CHURCH-Website-",
            live: ""
        },
        {
            title: "Doorlock System",
            description: "An automated security IoT door locking system with sensor controls, RFID scanners, access logging, and a web admin monitoring board.",
            tech: ["Arduino", "C++", "PHP", "Tailwind CSS", "HTML5"],
            category: "IoT / Hardware",
            role: "IoT Engineer",
            github: "https://github.com/KokoDec/Doorlock-System",
            live: ""
        },
        {
            title: "Aralnatics",
            description: "An advanced learning management platform featuring lesson modules, interactive assessments, progress tracing charts, and educational portals for teachers and students.",
            tech: ["PHP", "Tailwind CSS", "HTML5", "MySQL"],
            category: "Web Platform",
            role: "Fullstack Developer",
            github: "",
            live: "https://aralnatics.com/"
        }
    ];

    const skillCategories = [
        {
            title: "Frontend Engineering",
            icon: <Code className="w-5 h-5 text-cyan-400" />,
            skills: ["React.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 / CSS3", "Next.js", "Inertia.js"]
        },
        {
            title: "Backend Development",
            icon: <Server className="w-5 h-5 text-indigo-400" />,
            skills: ["React.js", "Laravel", "PHP MVC", "RESTful APIs"]
        },
        {
            title: "Database & DevOps",
            icon: <Database className="w-5 h-5 text-purple-400" />,
            skills: ["MySQL / PostgreSQL", "MongoDB", "Git & GitHub", "Vite / NPM", "Firebase", "REST APIs"]
        }
    ];

    return (
        <>
            <Head>
                <title>Bryan | Cosmic Portfolio</title>
                <meta name="description" content="Welcome to my personal cosmic web developer portfolio showcasing Laravel, React, and modern web application projects." />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
            </Head>

            {/* Custom Outer Space CSS Animations */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes twinkle {
                    0%, 100% { opacity: 0.15; transform: scale(0.8); }
                    50% { opacity: 1; transform: scale(1.25); }
                }
                @keyframes float-slow {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-16px) rotate(1.5deg); }
                }
                @keyframes shooting-star {
                    0% { transform: translateX(0) translateY(0) rotate(-45deg) scale(0); opacity: 0; }
                    1% { opacity: 1; }
                    12% { transform: translateX(-350px) translateY(350px) rotate(-45deg) scale(1); opacity: 0; }
                    100% { transform: translateX(-350px) translateY(350px) rotate(-45deg) scale(0); opacity: 0; }
                }
                .nebula-glow {
                    mix-blend-mode: plus-lighter;
                }
            `}} />

            <div className="min-h-screen bg-[#020206] text-zinc-100 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-purple-600 selection:text-white relative overflow-hidden">

                {/* Twinkling Starfield */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    {stars.map((star) => (
                        <div
                            key={star.id}
                            className={`absolute rounded-full ${star.size}`}
                            style={{
                                top: star.top,
                                left: star.left,
                                animation: `twinkle ${star.duration} infinite ease-in-out`,
                                animationDelay: star.delay
                            }}
                        />
                    ))}
                </div>

                {/* Shooting Stars */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    <div
                        className="absolute top-[15%] right-[25%] w-[1.5px] h-[70px] bg-gradient-to-t from-transparent via-cyan-400/50 to-white rounded-full opacity-0"
                        style={{ animation: 'shooting-star 14s infinite linear', animationDelay: '1s' }}
                    />
                    <div
                        className="absolute top-[45%] right-[8%] w-[1.5px] h-[90px] bg-gradient-to-t from-transparent via-purple-500/50 to-white rounded-full opacity-0"
                        style={{ animation: 'shooting-star 19s infinite linear', animationDelay: '6s' }}
                    />
                    <div
                        className="absolute top-[8%] left-[15%] w-[1.5px] h-[60px] bg-gradient-to-t from-transparent via-indigo-400/50 to-white rounded-full opacity-0"
                        style={{ animation: 'shooting-star 11s infinite linear', animationDelay: '10s' }}
                    />
                </div>

                {/* Cosmic Nebulae Glow Fields */}
                <div className="absolute top-[-15%] left-[-15%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-purple-900/20 via-indigo-950/15 to-transparent blur-[140px] pointer-events-none nebula-glow" />
                <div className="absolute bottom-[10%] right-[-15%] w-[70%] h-[70%] rounded-full bg-gradient-to-tl from-purple-800/15 via-pink-950/10 to-transparent blur-[150px] pointer-events-none nebula-glow" />
                <div className="absolute top-[35%] left-[30%] w-[45%] h-[45%] rounded-full bg-cyan-900/10 blur-[130px] pointer-events-none nebula-glow" />

                {/* Orbital Rings */}
                <div className="absolute top-[5%] right-[-20%] w-[1000px] h-[1000px] rounded-full border border-purple-500/5 pointer-events-none z-0" />
                <div className="absolute top-[5%] right-[-20%] w-[1500px] h-[1500px] rounded-full border border-indigo-500/5 pointer-events-none z-0" />
                <div className="absolute top-[5%] right-[-20%] w-[2000px] h-[2000px] rounded-full border border-cyan-500/3 pointer-events-none z-0" />

                {/* Scroll progress bar */}
                <div
                    className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 z-50 transition-all duration-100"
                    style={{ width: `${scrollProgress}%` }}
                />

                {/* Header / Navigation */}
                <nav className="fixed top-0 left-0 w-full z-40 bg-[#020206]/75 backdrop-blur-lg border-b border-purple-950/20">
                    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                        <span
                            onClick={() => scrollToSection('home')}
                            className="text-xl font-extrabold tracking-widest cursor-pointer bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent hover:opacity-90 transition-opacity font-['Space_Grotesk']"
                        >
                            BRYAN.DEV
                        </span>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center space-x-10">
                            {['home', 'projects', 'skills', 'contact'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item)}
                                    className={`text-xs font-semibold uppercase tracking-widest transition-all relative py-2 font-['Space_Grotesk'] ${activeSection === item ? 'text-cyan-400' : 'text-zinc-400 hover:text-zinc-100'
                                        }`}
                                >
                                    {item}
                                    {activeSection === item && (
                                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                                    )}
                                </button>
                            ))}
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg border border-cyan-500/40 text-cyan-400 bg-cyan-500/5 hover:bg-cyan-500 hover:text-black hover:font-bold transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.15)] font-['Space_Grotesk']"
                            >
                                Let's Talk
                            </button>
                        </div>

                        {/* Mobile menu trigger */}
                        <button
                            className="md:hidden p-2 text-zinc-400 hover:text-zinc-100 transition-colors"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>

                    {/* Mobile Menu Panel */}
                    {mobileMenuOpen && (
                        <div className="md:hidden w-full bg-[#020206] border-b border-purple-950/30 py-6 px-6 space-y-4">
                            {['home', 'projects', 'skills', 'contact'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item)}
                                    className={`block w-full text-left py-2 text-sm font-bold uppercase tracking-wider font-['Space_Grotesk'] ${activeSection === item ? 'text-cyan-400' : 'text-zinc-400'
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="w-full py-3.5 text-center text-xs font-bold uppercase tracking-wider rounded-lg bg-cyan-500 text-black transition-all duration-300 shadow-[0_4px_15px_rgba(34,211,238,0.3)] font-['Space_Grotesk']"
                            >
                                Contact Me
                            </button>
                        </div>
                    )}
                </nav>

                {/* Hero Section */}
                <section id="home" className="min-h-screen flex items-center justify-center pt-24 px-6 relative z-10">
                    <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                        <div className="md:col-span-7 space-y-6">
                            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-950/20 border border-purple-500/20 text-xs font-semibold tracking-wide text-purple-300">
                                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                                <span>Freelance & Full-time | Ready to connect</span>
                            </div>

                            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1] font-['Space_Grotesk']">
                                The Laravel + <br />
                                <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.2)]">
                                    React Catalyst
                                </span>
                            </h1>

                            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-lg">
                                Hi, I'm Bryan. I build streamlined, modern web applications. Think of me as the engineer who makes Laravel and React play perfectly together to create fast, scalable apps.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 pt-2">
                                <button
                                    onClick={() => scrollToSection('projects')}
                                    className="px-6 py-3.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-black hover:text-black font-bold flex items-center justify-center space-x-2 transition-all shadow-[0_4px_25px_rgba(34,211,238,0.3)] active:scale-[0.98] font-['Space_Grotesk']"
                                >
                                    <span>Explore My Work</span>
                                    <ArrowRight className="w-4 h-4 text-black stroke-[3]" />
                                </button>
                                <button
                                    onClick={() => scrollToSection('contact')}
                                    className="px-6 py-3.5 rounded-lg bg-zinc-950/60 hover:bg-zinc-900 border border-purple-950/40 hover:border-purple-500/40 text-zinc-300 font-medium transition-all active:scale-[0.98]"
                                >
                                    Transmit Message
                                </button>
                            </div>
                        </div>

                        {/* Interactive Floating Control Panel */}
                        <div className="md:col-span-5 flex justify-center">
                            <div
                                className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl bg-zinc-950/40 border border-purple-500/20 p-6 flex flex-col justify-between shadow-[0_15px_45px_rgba(0,0,0,0.6)] group overflow-hidden"
                                style={{ animation: 'float-slow 7s infinite ease-in-out' }}
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-400 to-purple-500 opacity-15 blur-2xl group-hover:opacity-30 transition-opacity" />
                                <div className="flex items-center justify-between">
                                    <div className="flex space-x-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-cyan-400/80 animate-pulse" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-purple-500/80" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-pink-500/80" />
                                    </div>
                                    <Terminal className="w-5 h-5 text-cyan-400" />
                                </div>
                                <div className="space-y-4 my-auto pt-4">
                                    <div className="text-zinc-500 text-xs font-mono">cosmic.profile.json</div>
                                    <div className="font-mono text-xs sm:text-sm text-cyan-300">
                                        <span className="text-purple-400">const</span> developer = &#123;<br />
                                        &nbsp;&nbsp;name: <span className="text-pink-400">"Bryan"</span>,<br />
                                        &nbsp;&nbsp;focus: <span className="text-pink-400">"Laravel + React"</span>,<br />
                                        &nbsp;&nbsp;skills: [<span className="text-cyan-400">"Modern UI"</span>, <span className="text-cyan-400">"APIs"</span>],<br />
                                        &nbsp;&nbsp;status: <span className="text-pink-400">"Active Orbit"</span><br />
                                        &#125;;
                                    </div>
                                </div>
                                <div className="text-zinc-500 text-xs flex justify-between items-center border-t border-purple-950/40 pt-3">
                                    <span className="inline-flex items-center gap-1.5"><MapPin className="w-3 h-3 text-cyan-400" /> Earth Node</span>
                                    <span className="text-purple-400 font-semibold font-mono">v12.0.2</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Projects Section */}
                <section id="projects" className="py-28 px-6 bg-[#020206]/40 border-y border-purple-950/20 relative z-10">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center md:text-left space-y-3 mb-16">
                            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400 font-['Space_Grotesk']">Deep Space Scaffolds</span>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Space_Grotesk']">Featured Projects</h2>
                            <p className="text-zinc-400 max-w-lg text-sm sm:text-base">
                                A curated selection of web applications engineered with clean code architecture, smooth API flows, and stellar layouts.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {projects.map((project, idx) => (
                                <div
                                    key={idx}
                                    className="group rounded-2xl bg-zinc-950/20 hover:bg-zinc-950/60 border border-purple-950/30 hover:border-cyan-500/30 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.06)] active:scale-[0.99] relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-28 h-28 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-cyan-500/10 transition-colors" />

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 text-xs font-medium">
                                                {project.category}
                                            </span>
                                            <span className="text-zinc-500 text-xs font-mono">{project.role}</span>
                                        </div>

                                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors flex items-center gap-2">
                                            {project.title}
                                        </h3>
                                        <p className="text-zinc-400 text-sm leading-relaxed">
                                            {project.description}
                                        </p>
                                    </div>

                                    <div className="space-y-5 pt-6 mt-6 border-t border-purple-950/20">
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech.map((t, i) => (
                                                <span key={i} className="text-xs text-zinc-400 bg-purple-950/20 border border-purple-900/30 px-2 py-0.5 rounded">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs font-semibold text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors"
                                                >
                                                    <Github className="w-3.5 h-3.5" /> Source
                                                </a>
                                            )}
                                            {project.live && (
                                                <a
                                                    href={project.live}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors"
                                                >
                                                    <Globe className="w-3.5 h-3.5" /> Live Demo <ExternalLink className="w-3 h-3" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Skills Section */}
                <section id="skills" className="py-28 px-6 relative z-10">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center md:text-left space-y-3 mb-16">
                            <span className="text-xs font-semibold uppercase tracking-widest text-purple-400 font-['Space_Grotesk']">Cosmic Arsenal</span>
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Space_Grotesk']">Skills & Tech Stack</h2>
                            <p className="text-zinc-400 max-w-lg text-sm sm:text-base">
                                System competencies across frontend logic, backend processing, data management, and operational workflows.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {skillCategories.map((category, idx) => (
                                <div
                                    key={idx}
                                    className="bg-zinc-950/20 border border-purple-950/20 hover:border-cyan-500/20 p-6 sm:p-8 rounded-2xl transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.3)] relative group"
                                >
                                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-purple-900/40 to-transparent group-hover:via-cyan-400/50 transition-all duration-500" />
                                    <div className="flex items-center space-x-3 mb-6">
                                        <div className="p-2.5 rounded-lg bg-zinc-950 border border-purple-950/30">
                                            {category.icon}
                                        </div>
                                        <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                                            {category.title}
                                        </h3>
                                    </div>

                                    <ul className="space-y-3.5">
                                        {category.skills.map((skill, sIdx) => (
                                            <li key={sIdx} className="flex items-center space-x-2.5 text-zinc-400 hover:text-zinc-200 transition-colors">
                                                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_rgba(34,211,238,0.5)]" />
                                                <span className="text-sm font-medium">{skill}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-28 px-6 bg-[#020206]/40 border-t border-purple-950/20 relative z-10">
                    <div className="max-w-5xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

                            {/* Contact Info Card */}
                            <div className="md:col-span-5 space-y-6">
                                <div className="space-y-3">
                                    <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400 font-['Space_Grotesk']">Signal Receiver</span>
                                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Space_Grotesk']">Establish Contact</h2>
                                    <p className="text-zinc-400 text-sm leading-relaxed">
                                        Have a job opening, freelance project, or position to discuss? Send a signal and I'll respond within a light day.
                                    </p>
                                </div>

                                <div className="space-y-4 pt-4">
                                    <a href="mailto:bryancasipe38@gmail.com" className="flex items-center space-x-4 p-4 rounded-xl bg-zinc-950/20 border border-purple-950/20 hover:border-cyan-500/20 transition-all hover:translate-x-1 group">
                                        <div className="p-3 rounded-lg bg-zinc-950 border border-purple-950/30 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-zinc-500 font-semibold uppercase tracking-wider">Email Address</div>
                                            <div className="text-sm font-semibold text-zinc-300 group-hover:text-white">bryancasipe38@gmail.com</div>
                                        </div>
                                    </a>

                                    <div className="flex items-center space-x-4 p-4 rounded-xl bg-zinc-950/20 border border-purple-950/20">
                                        <div className="p-3 rounded-lg bg-zinc-950 border border-purple-950/30 text-purple-400">
                                            <Phone className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-zinc-500 font-semibold uppercase tracking-wider">Direct Comms</div>
                                            <div className="text-sm font-semibold text-zinc-300">+63 9568846023</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Social Links */}
                                <div className="flex space-x-4 pt-2">
                                    <a href="https://github.com/KokoDec" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-zinc-950 border border-purple-950/20 hover:border-cyan-500/20 text-zinc-400 hover:text-white transition-all hover:-translate-y-0.5">
                                        <Github className="w-5 h-5" />
                                    </a>
                                    <a href="https://www.linkedin.com/in/casipe-bryan-c-7b0974302/?skipRedirect=true" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-zinc-950 border border-purple-950/20 hover:border-cyan-500/20 text-zinc-400 hover:text-white transition-all hover:-translate-y-0.5">
                                        <Linkedin className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div className="md:col-span-7 bg-zinc-950/20 border border-purple-950/20 p-6 sm:p-8 rounded-2xl backdrop-blur-sm relative overflow-hidden">
                                {formSubmitted ? (
                                    <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-fade-in">
                                        <CheckCircle className="w-16 h-16 text-cyan-400 animate-bounce shadow-[0_0_15px_rgba(34,211,238,0.2)] rounded-full" />
                                        <h3 className="text-2xl font-bold text-white">Transmission Successful</h3>
                                        <p className="text-zinc-400 text-sm max-w-sm">
                                            Job offer beamed successfully. Connection established, Bryan will review and respond shortly.
                                        </p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleFormSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-zinc-450">Recruiter / Company Name</label>
                                                <input
                                                    id="name"
                                                    type="text"
                                                    required
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    placeholder="Acme Corp"
                                                    className="w-full bg-zinc-955/60 border border-purple-950/40 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-3.5 px-4 text-sm text-zinc-200 placeholder-zinc-700 transition-all outline-none"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-zinc-450">Contact Email</label>
                                                <input
                                                    id="email"
                                                    type="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    placeholder="hiring@acme.com"
                                                    className="w-full bg-zinc-955/60 border border-purple-950/40 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-3.5 px-4 text-sm text-zinc-200 placeholder-zinc-700 transition-all outline-none"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-zinc-450">Job Opportunity Details</label>
                                            <textarea
                                                id="message"
                                                rows={5}
                                                required
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                placeholder="Hello Bryan, we have a job opening / project matching your skills..."
                                                className="w-full bg-zinc-955/60 border border-purple-950/40 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-lg py-3.5 px-4 text-sm text-zinc-200 placeholder-zinc-700 transition-all outline-none resize-none"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full py-4 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-black font-bold rounded-lg text-sm tracking-widest flex items-center justify-center space-x-2 transition-all shadow-[0_4px_15px_rgba(34,211,238,0.25)] active:scale-[0.99] font-['Space_Grotesk']"
                                        >
                                            <span>Transmit signal</span>
                                            <Send className="w-4 h-4 text-black stroke-[3]" />
                                        </button>
                                    </form>
                                )}
                            </div>

                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="py-12 border-t border-purple-950/20 text-center text-xs text-zinc-650 space-y-2 relative z-10">
                    <div>© {new Date().getFullYear()} Bryan. Base orbit established.</div>
                    <div className="flex justify-center space-x-1.5 items-center font-mono">
                        <span>Built in deep Laravel & React Orbit</span>
                    </div>
                </footer>
            </div>
        </>
    );
}


