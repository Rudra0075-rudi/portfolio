
import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { FiGithub, FiMail, FiArrowDown } from "react-icons/fi"

const HeroSection = () => {
  const splineRef = useRef(null)

  useEffect(() => {
    const existingScript = document.querySelector('script[data-spline-script="true"]')

    if (!existingScript) {
      const script = document.createElement("script")
      script.type = "module"
      script.src = "https://unpkg.com/@splinetool/viewer@1.12.98/build/spline-viewer.js"
      script.async = true
      script.dataset.splineScript = "true"
      document.head.appendChild(script)
    }

    const viewer = document.createElement("spline-viewer")
    viewer.setAttribute("url", "https://prod.spline.design/iLWLKnDPZD-9ka17/scene.splinecode")
    viewer.setAttribute("loading", "eager")
    // Overrides the scene's own background so the model renders as a
    // free-floating sticker instead of sitting in a black box.
    viewer.setAttribute("background", "transparent")
    viewer.style.width = "100%"
    viewer.style.height = "100%"
    viewer.style.background = "transparent"

    if (splineRef.current) {
      splineRef.current.innerHTML = ""
      splineRef.current.appendChild(viewer)
    }
  }, [])

  return (

    <section id="home" className="h-screen bg-gradient-to-b from-blue-800 to-black flex xl:flex-row
    flex-col-reverse items-center justify-between lg:px-24 px-10 overflow-hidden relative">


        {/* Left Content */  }
        <div className="z-40 xl:mb-0 mb-[20 %]">
            <motion.p
            initial={{ opacity:0, y:-20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                type: "spring",
                stiffness: 50,
                damping:25,
                delay:0.15,
                duration:1.4,
            }}
            className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300 md:text-base">
                Digital Business &amp; Automation · Reporting &amp; Presentations · QA
            </motion.p>
            <motion.h1
            initial={{ opacity:0, x:-100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
                type: "spring",
                stiffness: 50,
                damping:25,
                delay:0.35,
                duration:1.8,
            }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold z-50 mb-6 text-gray-100">
                Rudra Jyoti Maitra Soham
            </motion.h1>
            <motion.p
            initial={{ opacity:0, y:80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                type: "spring",
                stiffness: 50,
                damping:25,
                delay:0.5,
                duration:1.8,
            }}
            className="text-xl md:text-0.5xl lg:text-1xl text-blue-300 max-w-2xl z-50">
            Computer Science graduate from BRAC University who turns messy data and manual processes into dashboards, automated workflows, and reports people can actually act on. Available for full-time roles now.
            </motion.p>

            <motion.div
            initial={{ opacity:0, y:40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                type: "spring",
                stiffness: 50,
                damping:25,
                delay:0.9,
                duration:1.4,
            }}
            className="mt-8 flex flex-wrap items-center gap-4 z-50 relative">
                <a href="#projects" className="rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-transform duration-300 hover:scale-105">
                    View Projects
                </a>
                <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-gray-200 transition-colors duration-300 hover:border-white/50 hover:text-white">
                    Get In Touch
                </a>
                <a
                href="https://github.com/Rudra0075-rudi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-white/20 p-3 text-gray-200 transition-colors duration-300 hover:border-white/50 hover:text-white">
                    <FiGithub className="h-4 w-4" />
                </a>
                <a
                href="mailto:rjmsoham2003@gmail.com"
                aria-label="Email"
                className="rounded-full border border-white/20 p-3 text-gray-200 transition-colors duration-300 hover:border-white/50 hover:text-white">
                    <FiMail className="h-4 w-4" />
                </a>
            </motion.div>
        </div>
        {/* Right Spline / floating sticker orb.
            Anchored absolutely so it can scale up without squeezing the copy.
            Each layer owns exactly one transform: centering here, entrance on the
            next, the float loop on the last — otherwise they clobber each other. */}
        <div className="pointer-events-none absolute right-0 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ height: "min(86vh, 980px)", width: "min(86vh, 980px)" }}
          >
            <motion.div
              animate={{ y: [0, -22, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full w-full"
            >
              {/* Soft halo so the dark orb reads as a lit, floating object */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/25 blur-3xl"
              />
              <div ref={splineRef} className="pointer-events-auto relative h-full w-full" />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll cue */  }
        <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.6, duration: 1 }, y: { repeat: Infinity, duration: 1.8, ease: "easeInOut" } }}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-gray-300 hover:text-white xl:flex">
            <span className="text-xs tracking-widest">SCROLL</span>
            <FiArrowDown className="h-4 w-4" />
        </motion.a>

    </section>
  )
}

export default HeroSection
