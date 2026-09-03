
import {useRef, useEffect} from "react";
import {gsap} from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import myPhoto from "../assets/myphoto.webp";

const AboutSection = () => {
    const sectionRef = useRef(null)
    const titleRef = useRef(null)
    const descriptionRef = useRef(null)
    const intro = useRef(null)
    const photo = useRef(null)
    const star=useRef([])
    
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        
        // Reset all elements to their natural position first
        gsap.set([titleRef.current, descriptionRef.current, intro.current, photo.current], {
            y: 0,
            opacity: 1
        });

        // Simple fade-in up animations with minimal movement
        gsap.fromTo(
            titleRef.current,
            {opacity:0, y:50},
            {
                y: 0,
                opacity:1,
                duration:0.9,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse",
                }
            }
        )
        
        gsap.fromTo(
            descriptionRef.current,
            {opacity:0, y:50},
            {
                y: 0,
                opacity:1,
                duration:0.9,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 60%",
                    toggleActions: "play none none reverse",
                }
            }
        )
        
        gsap.fromTo(
            intro.current,
            {opacity:0, y:30, filter: "blur(5px)"},
            {
                y: 0,
                opacity:1,
                duration:1.2,
                filter: "blur(0px)",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 50%",
                    toggleActions: "play none none reverse",
                }
            }
        )
        
        gsap.fromTo(
            photo.current,
            {opacity:0, x: 250},
            {
                x: 0,
                opacity:1,
                duration:0.9,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 50%",
                    toggleActions: "play none none reverse",
                }
            }
        )
        //star
        star.current.forEach((star, index)=> {
            const direction = index % 2 === 0 ? 1 : -1 // Alternate direction
            const speed = 0.5 + Math.random() * 0.5

            gsap.to(star,{
                x : `${direction * (100+index * 20)}`,
                y : `${direction * -50-index * 10}`,
                
                ease: "none",

                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: speed,
                }
            })
        })
        return () => {
            ScrollTrigger.getAll().forEach((trigger) =>{
                if (trigger.vars.trigger === sectionRef.current) {
                    trigger.kill();
                }
            })
        }

    })
    const addTostar = (el)=>{
        if (el && !star.current.includes(el)) {
            star.current.push(el);
        }
    }
    
    return (
        <section id="about" ref={sectionRef} className="min-h-screen relative bg-gradient-to-b from-black to-[#9a74cf50] py-20">
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(50)].map((_,i)=> (

                    <div
                        key={i}
                        ref={addTostar}

                        className="absolute rounded-full bg-blue-100" 
                        style={{
                            width: `${i * 2 + 10}px`,
                            height: `${Math.random() * 3 + 12}px`,
                            backgroundColor: `rgba(255, 255, 255, ${Math.random()})`,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            opacity: 0.2+Math.random() * 0.4,
                            
                            
                                
                            
                        }}
                    />
                ))}

            </div>
            <div className="container mx-auto px-6 h-full flex flex-col justify-center items-center ">
                <h1 ref={titleRef} className="text-4xl md:text-6xl font-bold mb-8 text-center text-white ">
                    About Me 
                </h1>
                
                <div ref={intro} className="w-full flex flex-col lg:flex-row justify-between items-center gap-12 mt-12">
                    <div className="lg:w-200 w-full  h-[430px]  ">
                        <h3 ref={descriptionRef} className=" text-lg md:text-xl lg:text-2xl font-medium text-purple-300 text-center lg:text-left leading-relaxed ">
                            Hi, I'm Rudra — a Computer Science graduate based in Dhaka. Through my degree I kept a campus ambassador role and paid client work running alongside the coursework, and that mix is still how I like to work. I'm the kind of person who can't leave a manual, repetitive process alone: if something is being done by hand every week, I want to know why, and whether it still needs to be.
                            <br /><br />
                            What I enjoy most is the moment the messy part clicks into something clear — a dashboard that answers the actual question, a workflow that gives someone their afternoon back, a finding explained plainly to people who don't want the technical detail. I'd rather report the honest result than the flattering one, and I'm curious enough to keep picking up whatever the problem needs next.
                        </h3>
                    </div>

                    <div  className="lg:w-1/2  w-full   flex justify-content  " >
                        <img

                            ref={photo}

                            src={myPhoto}
                            alt="Rudra"
                            className="lg:h-[28rem] flex justify-between  md:h-[25rem] h-[20rem] lg:-ml-120 lg:-mt-16 ml-16 mr-auto  mix-blend-lighten bg-transparent mask-bottom-fade 
                            [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)] 
                            [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
                            
                        />
                        
                        
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection