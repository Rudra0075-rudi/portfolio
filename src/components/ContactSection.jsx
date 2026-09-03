import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiMail, FiPhone, FiGithub, FiMapPin, FiCopy, FiCheck } from "react-icons/fi";

const EMAIL = "rjmsoham2003@gmail.com";
const PHONE = "+880 1753-624327";

const ContactSection = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const cardRef = useRef(null);
    const [copied, setCopied] = useState(false);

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

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* clipboard blocked — the mailto card still works */
        }
    };

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="relative overflow-hidden bg-gradient-to-b from-[#12212f] to-black py-20"
        >
            <div className="container relative z-10 mx-auto px-6">
                <h2 ref={titleRef} className="mb-4 text-center text-4xl font-bold text-white md:text-6xl">
                    Let&apos;s Talk
                </h2>
                <p className="mx-auto mb-14 max-w-xl text-center text-lg text-blue-200">
                    Open to freelance work and full-time opportunities — reach out directly, no forms.
                </p>

                <div ref={cardRef} className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
                    <a
                        href={`mailto:${EMAIL}`}
                        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40"
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                            <FiMail className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-sm text-gray-400">Email</div>
                            <div className="truncate text-white group-hover:text-blue-300">{EMAIL}</div>
                        </div>
                    </a>

                    <button
                        type="button"
                        onClick={copyEmail}
                        className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40"
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
                            {copied ? <FiCheck className="h-5 w-5" /> : <FiCopy className="h-5 w-5" />}
                        </div>
                        <div className="min-w-0">
                            <div className="text-sm text-gray-400">{copied ? "Copied!" : "Copy email"}</div>
                            <div className="truncate text-white">One click, no mail app needed</div>
                        </div>
                    </button>

                    <a
                        href={`tel:${PHONE.replace(/\s+/g, "")}`}
                        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-400/40"
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-500/15 text-green-300">
                            <FiPhone className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-sm text-gray-400">Phone</div>
                            <div className="truncate text-white group-hover:text-green-300">{PHONE}</div>
                        </div>
                    </a>

                    <a
                        href="https://github.com/Rudra0075-rudi"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/40"
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                            <FiGithub className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-sm text-gray-400">GitHub</div>
                            <div className="truncate text-white group-hover:text-gray-300">github.com/Rudra0075-rudi</div>
                        </div>
                    </a>
                </div>

                <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-400">
                    <FiMapPin className="h-4 w-4" />
                    Dhaka, Bangladesh
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
