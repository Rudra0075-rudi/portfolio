import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiBookOpen } from "react-icons/fi";

const GraphMotif = () => (
    <svg viewBox="0 0 300 220" className="h-auto w-full max-w-xs" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="graphBg" x1="0" y1="0" x2="300" y2="220" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#a78bfa" stopOpacity="0.18" />
                <stop offset="1" stopColor="#a78bfa" stopOpacity="0" />
            </linearGradient>
        </defs>
        <rect width="300" height="220" rx="18" fill="url(#graphBg)" />
        {[
            [150, 110, 60, 50, 0.85],
            [150, 110, 230, 55, 0.35],
            [150, 110, 55, 160, 0.5],
            [150, 110, 220, 165, 0.9],
            [150, 110, 150, 35, 0.25],
            [60, 50, 55, 160, 0.3],
            [230, 55, 220, 165, 0.3],
        ].map(([x1, y1, x2, y2, w], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#a78bfa" strokeOpacity={w} strokeWidth={1 + w * 2.5} />
        ))}
        {[[150, 110, 9], [60, 50, 6], [230, 55, 6], [55, 160, 6], [220, 165, 6], [150, 35, 5]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#0b0b16" stroke="#a78bfa" strokeWidth="1.5" />
        ))}
    </svg>
);

const stats = [
    { label: "Biopsy samples", value: "1,058" },
    { label: "GEO cohorts", value: "10" },
    { label: "Graph genes", value: "72" },
    { label: "Model configs", value: "15" },
];

const ResearchSection = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const cardRef = useRef(null);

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
            cardRef.current,
            { opacity: 0, y: 60 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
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
            id="research"
            ref={sectionRef}
            className="relative overflow-hidden bg-gradient-to-b from-[#9a74cf50] to-black py-20"
        >
            <div className="container relative z-10 mx-auto px-6">
                <h2 ref={titleRef} className="mb-4 text-center text-4xl font-bold text-white md:text-6xl">
                    Research &amp; Education
                </h2>
                <p className="mx-auto mb-14 max-w-xl text-center text-lg text-purple-300">
                    Where the data-analyst side of my work gets pushed the hardest.
                </p>

                <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,280px)_1fr]">
                    <div className="flex flex-col justify-center rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                        <FiBookOpen className="mb-4 h-8 w-8 text-blue-400" />
                        <h3 className="text-xl font-bold text-white">B.Sc. in Computer Science</h3>
                        <p className="mt-1 text-purple-300">BRAC University, Dhaka</p>
                        <p className="mt-4 text-sm text-gray-400">Graduated 2026</p>
                    </div>

                    <div ref={cardRef} className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                        <div className="flex flex-col gap-8 md:flex-row md:items-start">
                            <div className="flex-1">
                                <span className="rounded-full border border-purple-400/30 px-3 py-1 text-xs font-medium text-purple-300">
                                    Undergraduate Thesis · 5-member team
                                </span>
                                <h3 className="mt-4 text-xl font-bold text-white md:text-2xl">
                                    Graph Attention Versus Tabular Models for Early Liver Fibrosis Staging
                                </h3>
                                <p className="mt-1 text-sm text-gray-400">A Leakage-Controlled Multi-Cohort Benchmark</p>

                                <ul className="mt-5 space-y-3 text-sm text-gray-300 md:text-base">
                                    <li className="flex gap-3">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                                        Harmonised 1,058 biopsy-staged samples from ten public GEO cohorts into a 72-gene STRING interaction graph with a leakage-controlled 26-feature node schema.
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                                        Benchmarked a deviation-aware, cohort-adversarial graph attention network against 15 tabular and hybrid configurations under one seven-fold leave-one-dataset-out protocol.
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                                        Reported the null outcome: tabular baselines beat the graph model in every held-out cohort — bounding where biological graph priors actually pay off at this data scale.
                                    </li>
                                </ul>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    {["Python", "PyTorch Geometric", "scikit-learn", "XGBoost"].map((tag) => (
                                        <span key={tag} className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-gray-300">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="flex shrink-0 items-center justify-center">
                                <GraphMotif />
                            </div>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4">
                            {stats.map((s) => (
                                <div key={s.label} className="text-center">
                                    <div className="text-2xl font-bold text-white md:text-3xl">{s.value}</div>
                                    <div className="mt-1 text-xs text-gray-400">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ResearchSection;
