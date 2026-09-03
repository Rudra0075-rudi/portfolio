import { FiGithub, FiMail } from "react-icons/fi";

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-white/10 bg-black py-8">
            <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 text-sm text-gray-500 md:flex-row">
                <p>© {year} Rudra Jyoti Maitra Soham. Built with React, Tailwind &amp; GSAP.</p>
                <div className="flex items-center gap-5">
                    <a
                        href="https://github.com/Rudra0075-rudi"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-blue-400"
                        aria-label="GitHub"
                    >
                        <FiGithub className="h-4 w-4" />
                    </a>
                    <a
                        href="mailto:rjmsoham2003@gmail.com"
                        className="transition-colors hover:text-blue-400"
                        aria-label="Email"
                    >
                        <FiMail className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
