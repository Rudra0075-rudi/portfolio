import { motion } from "framer-motion"
import { FiGithub, FiMail, FiMenu, FiX } from "react-icons/fi"
import { useState, useEffect } from "react";

const navItems = ["Home", "About", "Research", "Services", "Skills", "Projects", "Contact"];

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-black/70 backdrop-blur-md shadow-lg shadow-black/20" : "bg-transparent"}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
            {/* Logo */ }
            <motion.a
            href="#home"
            initial={{ opacity:0, x:-50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
                type: "spring",
                stiffness: 50,
                damping:25,
                delay:0.3,
                duration:1.2,
             }}
            className="flex items-center">
                <div className="h-10 w-10 bg-gray-800 rounded-xl bg-gradient-to-r from-blue-500 to-blue-100 flex items-center justify-center text-cyan-200 font-bold text-xl mr-3">

                    R
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-gray-300 to-gray-100 bg-clip-text text-transparent ">
                    Rudra's Portfolio
                </span>

            </motion.a>
            {/* Navigation */  }
            <nav className="lg:flex hidden space-x-7">
                {navItems.map((item, index) => (
                    <motion.a
                    key={item}
                    initial={{ opacity:0, y:-20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 50,
                        damping:25,
                        delay:0.3 + index * 0.1,
                        duration:1.2,
                     }}
                    className="relative text-gray-200
                    hover:text-blue-400 font-medium
                    transition-colors duration-300 group"
                    href={`#${item.toLowerCase()}`}>
                        {item}
                        <span className="absolute
                         bottom-0 left-0 w-0 h-0.5 bg-blue-500 duration-300
                         group-hover:w-full transition-all ease-in-out">

                         </span>

                    </motion.a>
                ))}
            </nav>
            {/* Social + CTA */  }
            <div className="lg:flex hidden items-center space-x-4">
                <motion.a
                initial={{ opacity:0, scale:0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                        delay:1.3,
                        duration:0.8,
                        type: "spring",
                        stiffness: 50,
                        damping:25,
                     }}
                className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                href="https://github.com/Rudra0075-rudi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub">
                    <FiGithub className="w-5 h-5" />
                </motion.a>

                <motion.a
                initial={{ opacity:0, scale:0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                        delay:1.45,
                        duration:0.8,
                        type: "spring",
                        stiffness: 50,
                        damping:25,
                     }}
                className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                href="mailto:rjmsoham2003@gmail.com"
                aria-label="Email">
                    <FiMail className="w-5 h-5" />
                </motion.a>

                <motion.a
                initial={{ opacity:0, scale:0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                        delay:1.6,
                        duration:0.8,
                        type: "spring",
                        stiffness: 50,
                        damping:25,
                     }}
                href="#contact"
                className="rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition-transform duration-300 hover:scale-105">
                    Let's Talk
                </motion.a>
            </div>
            {/* Mobile Menu Icon */  }
            <div className="lg:hidden flex items-center">
                <motion.button
                initial={{ scale:0.7 }}
                className="text-gray-200 hover:text-blue-400 focus:outline-none toggle-menu" onClick={toggleMenu}>
                    {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
                </motion.button>

            </div>
        </div>
        {/* Mobile Menu */  }
        <motion.div
        initial={{ height:0, opacity:0 }}
        animate={{
            opacity: isOpen ? 1 : 0,
            height: isOpen ? "auto" : 0,
        }}
        transition={{ duration:0.5 }}
        className="lg:hidden overflow-hidden bg-black/90 backdrop-blur-md shadow-lg px-4 py-5 space-y-5">
            <nav className="flex flex-col space-y-4">
                {navItems.map((item) => (
                    <a onClick={toggleMenu} key={item} className="text-gray-200 hover:text-blue-400 font-medium transition-colors duration-300" href={`#${item.toLowerCase()}`}>
                        {item}
                    </a>
                ))}
            </nav>
            <div className="pt-4 border-t border-gray-700 flex space-x-6">
                <div className="flex space-x-4">
                    <a className="text-gray-200 hover:text-blue-400 transition-colors duration-300" href="https://github.com/Rudra0075-rudi" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <FiGithub className="w-5 h-5" />
                    </a>
                    <a className="text-gray-200 hover:text-blue-400 transition-colors duration-300" href="mailto:rjmsoham2003@gmail.com" aria-label="Email">
                        <FiMail className="w-5 h-5" />
                    </a>
                </div>

            </div>

        </motion.div>

    </header>
  )
}

export default Header
