import { useRef, useEffect } from "react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SlShareAlt } from "react-icons/sl";

const NetworkArt = ({ accent = "#1BA0D7" }) => (
    <svg viewBox="0 0 400 260" className="h-full w-auto max-w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="netBg" x1="0" y1="0" x2="400" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor={accent} stopOpacity="0.2" />
                <stop offset="1" stopColor={accent} stopOpacity="0" />
            </linearGradient>
        </defs>
        <rect width="400" height="260" rx="20" fill="url(#netBg)" />
        {[
            [200, 130, 80, 60],
            [200, 130, 320, 60],
            [200, 130, 80, 200],
            [200, 130, 320, 200],
            [80, 60, 80, 200],
            [320, 60, 320, 200],
        ].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" />
        ))}
        {["M200,130 L80,60", "M200,130 L320,60", "M200,130 L80,200", "M200,130 L320,200"].map((d, i) => (
            <circle key={i} r="3.5" fill={accent}>
                <animateMotion dur={`${3 + i}s`} repeatCount="indefinite" path={d} />
            </circle>
        ))}
        <circle cx="200" cy="130" r="18" fill="#0b0b16" stroke={accent} strokeWidth="2" />
        {[[80, 60], [320, 60], [80, 200], [320, 200]].map(([x, y], i) => (
            <rect key={i} x={x - 13} y={y - 13} width="26" height="26" rx="6" fill="#0b0b16" stroke={accent} strokeWidth="1.5" />
        ))}
    </svg>
);

const DashboardArt = ({ accent = "#F2C811" }) => {
    const bars = [40, 70, 50, 90, 65, 35];
    return (
        <svg viewBox="0 0 400 260" className="h-full w-auto max-w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="dashBg" x1="0" y1="0" x2="400" y2="260" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor={accent} stopOpacity="0.18" />
                    <stop offset="1" stopColor={accent} stopOpacity="0" />
                </linearGradient>
            </defs>
            <rect width="400" height="260" rx="20" fill="url(#dashBg)" />
            <line x1="40" y1="210" x2="360" y2="210" stroke="#ffffff" strokeOpacity="0.25" />
            {bars.map((h, i) => (
                <rect key={i} x={60 + i * 50} y={210 - h} width="26" height={h} rx="6" fill={accent} fillOpacity="0.8" />
            ))}
            <polyline
                points="73,150 123,120 173,160 223,90 273,130 323,170"
                fill="none"
                stroke="#a78bfa"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

const AutomationArt = ({ accent = "#EA4B71" }) => (
    <svg viewBox="0 0 400 260" className="h-full w-auto max-w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="autoBg" x1="0" y1="0" x2="400" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor={accent} stopOpacity="0.18" />
                <stop offset="1" stopColor="#8E75B2" stopOpacity="0" />
            </linearGradient>
        </defs>
        <rect width="400" height="260" rx="20" fill="url(#autoBg)" />
        <path d="M60,130 C110,130 110,70 160,70 S210,130 260,130 S310,190 350,190" stroke={accent} strokeOpacity="0.5" strokeWidth="2" fill="none" strokeDasharray="6 6" />
        <path d="M60,130 C110,130 110,190 160,190 S210,130 260,130 S310,70 350,70" stroke="#8E75B2" strokeOpacity="0.5" strokeWidth="2" fill="none" strokeDasharray="6 6" />
        {[[60, 130], [160, 70], [260, 130], [350, 190], [160, 190], [350, 70]].map(([x, y], i) => (
            <rect key={i} x={x - 18} y={y - 14} width="36" height="28" rx="8" fill="#0b0b16" stroke={i % 2 ? "#8E75B2" : accent} strokeWidth="1.5" />
        ))}
        <circle r="3.5" fill={accent}>
            <animateMotion dur="4s" repeatCount="indefinite" path="M60,130 C110,130 110,70 160,70 S210,130 260,130 S310,190 350,190" />
        </circle>
        <circle r="3.5" fill="#8E75B2">
            <animateMotion dur="4.5s" repeatCount="indefinite" path="M60,130 C110,130 110,190 160,190 S210,130 260,130 S310,70 350,70" />
        </circle>
    </svg>
);

const MarketplaceArt = ({ accent = "#FF2D20" }) => (
    <svg viewBox="0 0 400 260" className="h-full w-auto max-w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="homeBg" x1="0" y1="0" x2="400" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor={accent} stopOpacity="0.18" />
                <stop offset="1" stopColor={accent} stopOpacity="0" />
            </linearGradient>
        </defs>
        <rect width="400" height="260" rx="20" fill="url(#homeBg)" />
        <path d="M150,150 L200,105 L250,150 V205 H150 Z" fill="#0b0b16" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        <rect x="188" y="165" width="24" height="40" fill={accent} fillOpacity="0.55" />
        <circle cx="90" cy="150" r="20" fill="#0b0b16" stroke={accent} strokeWidth="1.5" />
        <circle cx="310" cy="150" r="20" fill="#0b0b16" stroke="#facc15" strokeWidth="1.5" />
        <line x1="110" y1="150" x2="150" y2="150" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="250" y1="150" x2="290" y2="150" stroke="#facc15" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="4 4" />
    </svg>
);

const BlogArt = ({ accent = "#47A248" }) => (
    <svg viewBox="0 0 400 260" className="h-full w-auto max-w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="blogBg" x1="0" y1="0" x2="400" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor={accent} stopOpacity="0.18" />
                <stop offset="1" stopColor="#61DAFB" stopOpacity="0" />
            </linearGradient>
        </defs>
        <rect width="400" height="260" rx="20" fill="url(#blogBg)" />
        <rect x="40" y="40" width="320" height="180" rx="12" fill="#0b0b16" stroke="#ffffff" strokeOpacity="0.15" />
        <circle cx="58" cy="58" r="4" fill="#ef4444" />
        <circle cx="72" cy="58" r="4" fill="#eab308" />
        <circle cx="86" cy="58" r="4" fill="#22c55e" />
        <rect x="56" y="80" width="120" height="80" rx="8" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="1.5" />
        <rect x="190" y="80" width="150" height="10" rx="5" fill="#61DAFB" fillOpacity="0.7" />
        <rect x="190" y="100" width="150" height="8" rx="4" fill="#ffffff" fillOpacity="0.25" />
        <rect x="190" y="116" width="110" height="8" rx="4" fill="#ffffff" fillOpacity="0.25" />
        <rect x="56" y="172" width="284" height="8" rx="4" fill="#ffffff" fillOpacity="0.18" />
        <rect x="56" y="188" width="200" height="8" rx="4" fill="#ffffff" fillOpacity="0.18" />
    </svg>
);

const projects = [
    {
        id: 1,
        title: "E-Commerce Logistics Network Design",
        description:
            "A six-site enterprise network in Cisco Packet Tracer with a full VLSM addressing plan from a /16 base and RIPv2 routing — failover verified across floating and recursive routes.",
        tags: ["Cisco Packet Tracer", "VLSM", "RIPv2", "Static Routing"],
        art: NetworkArt,
        accent: "#1BA0D7",
        repo: "https://github.com/Rudra0075-rudi/cse421_networking_project",
    },
    {
        id: 2,
        title: "Customer Shopping Behavior Analysis",
        description:
            "Analysed 3,900 purchase records across 18 columns with Pandas and PostgreSQL to surface customer segments and revenue trends, delivered as an interactive Power BI dashboard.",
        tags: ["Python", "Pandas", "PostgreSQL", "Power BI"],
        art: DashboardArt,
        accent: "#F2C811",
        repo: "https://github.com/Rudra0075-rudi/Customer_Behavior_Data_analysis",
    },
    {
        id: 3,
        title: "AI Content Studio",
        description:
            "A 71-node n8n pipeline running the full content lifecycle through a Telegram bot — four chained Gemini agents, platform validation gates, a cron auto-publisher, and a weekly analytics loop.",
        tags: ["n8n", "Gemini 2.5 Flash", "Telegram Bot API", "Google Sheets"],
        art: AutomationArt,
        accent: "#EA4B71",
        repo: "https://github.com/Rudra0075-rudi/Ai_content_studio_automation_n8n",
    },
    {
        id: 4,
        title: "Fix Your Home",
        description:
            "A homeowner-tradesperson services marketplace: Laravel backend with migrations and RESTful controllers, a TypeScript/React + Vite frontend, and GitHub Actions CI/CD.",
        tags: ["Laravel", "TypeScript", "React", "PostgreSQL"],
        art: MarketplaceArt,
        accent: "#FF2D20",
        repo: "https://github.com/Rudra0075-rudi/Fix_Your_Home",
    },
    {
        id: 5,
        title: "Dynamic Portfolio & Blogging Platform",
        description:
            "A MERN portfolio and blogging site with a RESTful Express/MongoDB backend, image uploads, a responsive UI, and CI-driven Vercel deployment.",
        tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
        art: BlogArt,
        accent: "#47A248",
        repo: "https://github.com/Rudra0075-rudi/Arnob-portfolio",
    },
];

const ProjectsSection = () => {
    const sectionRef = useRef(null)
    const titleRef = useRef(null)
    const titleline=useRef(null)
    const trigger=useRef(null)
    const horizontalRef=useRef(null)
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(
            titleRef.current,
            {opacity:0, y:100},
            {
                y: 0,
                opacity:1,
                duration:0.9,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                }
            }
        )
        gsap.fromTo(
            titleline.current,
            {
                opacity:0,
                width:"0%",
            },
            {
                width: "100px",
                opacity:1,
                duration:0.9,

                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                }
            }
        )
        gsap.fromTo(
            trigger.current,
            {
                y: 100,
                rotationX:20,
                opacity:0,
            },
            {
                y:0,
                rotationX:0,
                opacity:1,
                duration:1,
                ease: "power2.out",
                delay:0.2,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse",
                }

            }
        )
        gsap.fromTo(
            sectionRef.current,
            {
                backgroundPosition: "50% 0%",

            },
            {
                backgroundPosition: "50% 100%",
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                }
            }
        )
        //horizontal scroll
        const horizontalScroll = gsap.to(".panel",{

            xPercent: -100 * (projects.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: () => `+=${horizontalRef.current.offsetWidth}`,
                pin: true,
                scrub: 1,
                snap: {
                    snapTo: 1 / (projects.length - 1),
                    duration: {min: 0.2, max: 0.3},
                    ease: 0.1,
                },
                invalidateOnRefresh: true,
            }

        })
        const panels = gsap.utils.toArray(".panel");
        panels.forEach((panel) => {
            const image = panel.querySelector(".project-image");
            const imageTitle = panel.querySelector(".project-title");
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: panel,
                    containerAnimation: horizontalScroll,
                    start: "left right",
                    end: "right left",
                    scrub: true,
                }
            })
            tl.fromTo(image,{scale: 0, rotate:-20,}, {scale: 1, rotate:1, duration:0.5});
            if (imageTitle) {
                tl.fromTo(imageTitle, { y:30}, { y:-100, duration:0.3}, 0.2);
            }

        });

    },[])


  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-10  bg-gradient-to-b from-[#2b2145] to-[#12212f] overflow-hidden">
        <div className="container mx-auto px-4 mb-4 relative z-10">
            <h2 ref={titleRef} className="text-4xl md:text-5xl font-bold text-center text-gray-100 ">
                Projects
            </h2>
            <div ref={titleline} className=" w-full h-1 bg-gradient-to-r from-white-500 to-blue-500 mx-auto z-40 opacity-0">

            </div>

        </div>
        <div ref={trigger} className="overflow-hidden">
            <div ref={horizontalRef} className="horizontal-section flex" style={{ width: `${projects.length * 100}%` }}>
                {projects.map((project)=>{
                    const Art = project.art;
                    return (
                    <div key={project.id} className="panel relative flex items-center justify-center" style={{ width: `${100 / projects.length}%` }}>
                        <div className="w-full h-full flex flex-col items-center justify-start gap-3 p-4 pt-4 md:pt-6">
                            <div
                                className="project-image flex w-full max-w-4xl items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-transparent p-6"
                                style={{ boxShadow: `0 30px 90px -25px ${project.accent}66`, height: "clamp(190px, 44vh, 420px)" }}
                            >
                                <Art accent={project.accent} />
                            </div>

                            <div className="w-full max-w-3xl text-center">
                                <h2 className="project-title flex items-center justify-center gap-3 text-xl md:text-2xl lg:text-3xl font-bold text-gray-100 z-50">
                                    {project.title}
                                    <a
                                        href={project.repo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`View ${project.title} on GitHub`}
                                        className="shrink-0 text-gray-400 transition-colors duration-300 hover:text-blue-400"
                                    >
                                        <SlShareAlt className="text-lg md:text-2xl" />
                                    </a>
                                </h2>
                                <p className="mt-2 text-sm md:text-base text-gray-300/90 leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full border px-3 py-1 text-xs font-medium"
                                            style={{ borderColor: `${project.accent}55`, color: project.accent }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    );
                })}

            </div>

        </div>
    </section>
  )
}

export default ProjectsSection
