import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiCode, FiZap, FiBarChart2, FiShare2, FiCheckSquare, FiFileText } from "react-icons/fi";

const services = [
    {
        icon: FiBarChart2,
        title: "Data Analytics & BI",
        description:
            "Cleaning and querying messy source data in SQL and Pandas, then modelling it into Power BI dashboards with the KPIs and slicers a team actually needs.",
        tags: ["Power BI", "PostgreSQL", "MySQL", "Python", "Pandas"],
        accent: "#F2C811",
    },
    {
        icon: FiZap,
        title: "Process Automation",
        description:
            "Replacing recurring manual steps with n8n workflows — LLM agents behind validation gates, webhooks, and scheduled runs, operated through a chat interface.",
        tags: ["n8n", "Gemini API", "OpenAI API", "Webhooks", "REST APIs"],
        accent: "#EA4B71",
    },
    {
        icon: FiShare2,
        title: "Network Design",
        description:
            "Multi-site network and addressing design — per-site routing and switching, DNS, email, web and DHCP services, with failover tested end to end.",
        tags: ["Cisco Packet Tracer", "VLSM", "RIPv2", "Static Routing"],
        accent: "#1BA0D7",
    },
    {
        icon: FiCheckSquare,
        title: "Quality Assurance & UAT",
        description:
            "Test planning and User Acceptance Testing off the back of SQA coursework, plus automated CI checks so regressions get caught before release.",
        tags: ["Test Planning", "UAT", "GitHub Actions", "CI/CD"],
        accent: "#47A248",
    },
    {
        icon: FiFileText,
        title: "Reporting & Presentations",
        description:
            "Turning analysis into something a stakeholder can act on — Excel and PowerPoint reports, business cases, and findings framed as recommendations, not raw output.",
        tags: ["MS Excel", "PowerPoint", "Business Cases", "Requirement Gathering"],
        accent: "#9C8FE0",
    },
    {
        icon: FiCode,
        title: "Web Development",
        description:
            "Client sites and internal tools built end to end, from database and API through to a responsive front end, deployed with CI from GitHub.",
        tags: ["React", "TypeScript", "Node.js", "Laravel", "MongoDB"],
        accent: "#61DAFB",
    },
];

const ServicesSection = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(
            titleRef.current,
            { opacity: 0, y: 50 },
            {
                y: 0,
                opacity: 1,
                duration: 0.9,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                },
            }
        );

        gsap.fromTo(
            cardsRef.current,
            { opacity: 0, y: 60 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 65%",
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
            id="services"
            ref={sectionRef}
            className="relative overflow-hidden bg-gradient-to-b from-black via-[#150c26] to-black py-20"
        >
            <div className="container relative z-10 mx-auto px-6">
                <h2 ref={titleRef} className="mb-4 text-center text-4xl font-bold text-white md:text-6xl">
                    Services
                </h2>
                <p className="mx-auto mb-4 max-w-2xl text-center text-lg text-purple-300">
                    Freelancing since 2024 — requirements gathered from non-technical clients, delivered end to end.
                </p>

                <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, i) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={service.title}
                                ref={(el) => (cardsRef.current[i] = el)}
                                className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-white/25"
                            >
                                <div
                                    className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                                    style={{ backgroundColor: `${service.accent}1a`, color: service.accent }}
                                >
                                    <Icon className="h-7 w-7" />
                                </div>
                                <h3 className="text-xl font-bold text-white">{service.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-gray-400">{service.description}</p>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {service.tags.map((tag) => (
                                        <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-gray-400">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
