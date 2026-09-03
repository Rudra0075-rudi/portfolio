import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiCode } from "react-icons/fi";
import {
    SiJavascript,
    SiTypescript,
    SiPython,
    SiPhp,
    SiHtml5,
    SiCss3,
    SiReact,
    SiVite,
    SiNodedotjs,
    SiExpress,
    SiLaravel,
    SiGit,
    SiGithub,
    SiMysql,
    SiPostgresql,
    SiMongodb,
    SiGithubactions,
    SiVercel,
    SiPandas,
    SiJupyter,
    SiGooglegemini,
    SiOpenai,
    SiN8N,
    SiCisco,
} from "react-icons/si";
import { TbSql, TbChartDonutFilled } from "react-icons/tb";

const BADGE = "clamp(40px, 8.5vw, 62px)";

const rings = [
    {
        id: "languages",
        label: "Languages",
        dot: "bg-yellow-400",
        radius: "clamp(58px, 15vw, 122px)",
        duration: 26,
        direction: "normal",
        items: [
            { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "Python", icon: SiPython, color: "#3776AB" },
            { name: "PHP", icon: SiPhp, color: "#777BB4" },
            { name: "SQL", icon: TbSql, color: "#4479A1" },
            { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
            { name: "CSS3", icon: SiCss3, color: "#1572B6" },
        ],
    },
    {
        id: "frameworks",
        label: "Frameworks & Tools",
        dot: "bg-cyan-400",
        radius: "clamp(102px, 27vw, 214px)",
        duration: 36,
        direction: "reverse",
        items: [
            { name: "React", icon: SiReact, color: "#61DAFB" },
            { name: "Vite", icon: SiVite, color: "#646CFF" },
            { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
            { name: "Express", icon: SiExpress, color: "#FFFFFF" },
            { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
            { name: "Git", icon: SiGit, color: "#F05032" },
            { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
        ],
    },
    {
        id: "data-ai-devops",
        label: "Data, AI & DevOps",
        dot: "bg-purple-400",
        radius: "clamp(148px, 40vw, 316px)",
        duration: 48,
        direction: "normal",
        items: [
            { name: "MySQL", icon: SiMysql, color: "#4479A1" },
            { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
            { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
            { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
            { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
            { name: "Pandas", icon: SiPandas, color: "#9C8FE0" },
            { name: "Jupyter", icon: SiJupyter, color: "#F37626" },
            { name: "Power BI", icon: TbChartDonutFilled, color: "#F2C811" },
            { name: "Gemini API", icon: SiGooglegemini, color: "#8E75B2" },
            { name: "OpenAI API", icon: SiOpenai, color: "#FFFFFF" },
            { name: "n8n", icon: SiN8N, color: "#EA4B71" },
            { name: "Cisco", icon: SiCisco, color: "#1BA0D7" },
        ],
    },
];

const OrbitBadge = ({ skill, angle, radius, ringDirection, duration }) => {
    const Icon = skill.icon;
    const counterDirection = ringDirection === "normal" ? "reverse" : "normal";

    return (
        <div
            className="absolute left-1/2 top-1/2"
            style={{ width: 0, height: 0, transform: `rotate(${angle}deg) translateX(${radius})` }}
        >
            <div
                className="orbit-counter-spin"
                style={{
                    width: BADGE,
                    height: BADGE,
                    margin: `calc(${BADGE} / -2)`,
                    animationDuration: `${duration}s`,
                    animationDirection: counterDirection,
                }}
            >
                <div className="group relative h-full w-full">
                    <span
                        className="absolute inset-0 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-70"
                        style={{ backgroundColor: skill.color }}
                    />
                    <div className="relative flex h-full w-full items-center justify-center rounded-full border border-white/15 bg-[#0b0b16]/90 backdrop-blur-sm transition-transform duration-300 group-hover:scale-125 group-hover:border-white/40">
                        <Icon className="h-3/5 w-3/5" style={{ color: skill.color }} />
                    </div>
                    <span className="pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 scale-0 whitespace-nowrap rounded-md border border-white/10 bg-black/90 px-2.5 py-1 text-xs font-medium text-white opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
                        {skill.name}
                    </span>
                </div>
            </div>
        </div>
    );
};

const OrbitRing = ({ ring }) => {
    const angleStep = 360 / ring.items.length;
    return (
        <div className="absolute inset-0">
            <div
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]"
                style={{ width: `calc(${ring.radius} * 2)`, height: `calc(${ring.radius} * 2)` }}
            />
            <div
                className="orbit-ring-spin absolute inset-0"
                style={{ animationDuration: `${ring.duration}s`, animationDirection: ring.direction }}
            >
                {ring.items.map((skill, i) => (
                    <OrbitBadge
                        key={skill.name}
                        skill={skill}
                        angle={i * angleStep}
                        radius={ring.radius}
                        ringDirection={ring.direction}
                        duration={ring.duration}
                    />
                ))}
            </div>
        </div>
    );
};

const Skill = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const orbitRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.set([titleRef.current, subtitleRef.current, orbitRef.current], {
            y: 0,
            opacity: 1,
        });

        gsap.fromTo(
            titleRef.current,
            { opacity: 0, y: 50 },
            {
                y: 0,
                opacity: 1,
                duration: 0.9,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse",
                },
            }
        );

        gsap.fromTo(
            subtitleRef.current,
            { opacity: 0, y: 30 },
            {
                y: 0,
                opacity: 1,
                duration: 0.9,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 62%",
                    toggleActions: "play none none reverse",
                },
            }
        );

        gsap.fromTo(
            orbitRef.current,
            { opacity: 0, scale: 0.85 },
            {
                opacity: 1,
                scale: 1,
                duration: 1.1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 55%",
                    toggleActions: "play none none reverse",
                },
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => {
                if (trigger.vars.trigger === sectionRef.current) {
                    trigger.kill();
                }
            });
        };
    }, []);

    return (
        <section
            id="skills"
            ref={sectionRef}
            className="relative min-h-screen overflow-hidden bg-gradient-to-b from-black to-[#9a74cf50] py-20"
        >
            <div className="container relative z-10 mx-auto flex flex-col items-center px-6">
                <h1
                    ref={titleRef}
                    className="mb-4 text-center text-4xl font-bold text-white md:text-6xl"
                >
                    Skills
                </h1>
                <p
                    ref={subtitleRef}
                    className="mb-14 max-w-xl text-center text-lg text-purple-300"
                >
                    Technologies I orbit around daily — hover a node to see what it is.
                </p>

                <div
                    ref={orbitRef}
                    className="orbit-system relative mx-auto aspect-square w-full max-w-[720px]"
                >
                    <span
                        className="orbit-ping absolute left-1/2 top-1/2 rounded-full border border-blue-400/30"
                        style={{ width: "5.5rem", height: "5.5rem", animationDelay: "0s" }}
                    />
                    <span
                        className="orbit-ping absolute left-1/2 top-1/2 rounded-full border border-purple-400/30"
                        style={{ width: "5.5rem", height: "5.5rem", animationDelay: "1.3s" }}
                    />

                    <div
                        className="absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 text-white shadow-[0_0_40px_rgba(99,102,241,0.55)]"
                        style={{ width: "clamp(72px, 15vw, 128px)", height: "clamp(72px, 15vw, 128px)" }}
                    >
                        <FiCode className="h-2/5 w-2/5" />
                        <span className="mt-1 text-[0.55rem] font-semibold tracking-wide md:text-xs">
                            STACK
                        </span>
                    </div>

                    {rings.map((ring) => (
                        <OrbitRing key={ring.id} ring={ring} />
                    ))}
                </div>

                <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                    {rings.map((ring) => (
                        <div key={ring.id} className="flex items-center gap-2 text-sm text-gray-400">
                            <span className={`h-2.5 w-2.5 rounded-full ${ring.dot}`} />
                            {ring.label}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skill;
