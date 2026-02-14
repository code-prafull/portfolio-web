import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import IMG from '../Components/assets/dp33.jpeg'; 

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Horizontal Scroll Animation
      const pin = gsap.fromTo(sectionRef.current, 
        { x: 0 }, 
        {
          x: "-100vw", // Yeh screen ko left move karega
          ease: "none",
          scrollTrigger: {
            trigger: triggerRef.current,
            start: "top top",
            end: "2000 top", // Scroll length
            scrub: 1,
            pin: true, // Screen ko wahi rok dega jab tak scroll ho raha hai
            anticipatePin: 1,
          }
        }
      );
      return () => pin.kill();
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={triggerRef} id="services" className="overflow-hidden ">
      <div ref={sectionRef} className="flex w-[200vw] h-screen bg-[#050505] relative">
        
        {/* PANEL 1: THE IDENTITY */}
        <div className="w-screen h-full flex flex-col justify-center px-10 md:px-32 relative">
          <div className="absolute top-20 left-20 opacity-10">
            <h1 className="text-[20vw] font-black text-white leading-none italic">SRIT</h1>
          </div>
          
          <div className="relative z-10 space-y-6">
            <h4 className="text-orange-500 font-bold tracking-[0.6em] text-[10px] uppercase">/ The Architect</h4>
            <h2 className="text-6xl md:text-[10vw] font-black text-white leading-none tracking-tighter uppercase">
              PRAFULL <br /> <span className="text-gray-800 italic underline decoration-orange-500/20">SINGH.</span>
            </h2>
            <p className="text-gray-500 text-lg md:text-2xl max-w-xl font-light leading-relaxed">
              B.Tech CSE '28 Student from Jabalpur. I translate complex logic into clean, component-driven interfaces.
            </p>
          </div>

          <div className="absolute bottom-20 right-20 flex gap-4 items-center">
            <span className="text-white/20 text-xs font-bold tracking-widest uppercase">Scroll to explore my core</span>
            <div className="w-20 h-[1px] bg-white/10 animate-pulse"></div>
          </div>
        </div>

        {/* PANEL 2: THE CORE (Photo + Skills) */}
        <div className="w-screen h-full bg-[#080808] flex items-center justify-center px-10 md:px-32 relative">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center w-full max-w-7xl">
            
            {/* Visual Side */}
            <div className="relative flex justify-center">
              <div className="w-64 h-64 md:w-96 md:h-96 rounded-2xl rotate-3 border border-white/5 overflow-hidden group">
                 <img src={IMG} alt="Prafull" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                 <div className="absolute inset-0 bg-orange-600/10 mix-blend-overlay"></div>
              </div>
              {/* Floating Tech Tags */}
              <div className="absolute -top-10 -left-10 p-6 bg-[#0a0a0a] border border-white/5 rounded-2xl shadow-2xl">
                <p className="text-orange-500 text-[10px] font-black tracking-widest uppercase">Expertise</p>
                <h4 className="text-white text-xl font-bold">C++ & React</h4>
              </div>
            </div>

            {/* Content Side */}
            <div className="space-y-10">
              <div>
                <h3 className="text-white text-3xl md:text-5xl font-black mb-6 tracking-tight uppercase">Engineering <br /> Discipline</h3>
                <p className="text-gray-400 text-sm md:text-lg leading-relaxed">
                  Deeply focused on mastering Data Structures and Algorithms. My approach is engineering-first: building modular, reusable systems that solve real problems.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h5 className="text-orange-500 text-3xl font-black italic">95%</h5>
                  <p className="text-gray-600 text-[9px] uppercase tracking-widest font-bold">Logic Efficiency</p>
                </div>
                <div>
                  <h5 className="text-orange-500 text-3xl font-black italic">2028</h5>
                  <p className="text-gray-600 text-[9px] uppercase tracking-widest font-bold">Graduation Year</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-0 right-0 p-10 opacity-5 select-none pointer-events-none text-[15vw] font-black uppercase">
            Jabalpur
          </div>
        </div>

      </div>
      
      {/* Noise Texture for that premium feel */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none z-[100]"></div>
    </section>
  );
};

export default About;