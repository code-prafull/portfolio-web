import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// Added your local image import here
import IMG from '../Components/assets/dp.jpg'; 

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom", 
          end: "top top",      
          scrub: 2, 
        }
      });

      tl.fromTo(pageRef.current, 
        { 
          rotateX: -115,       
          y: 300,              
          z: -1000,            
          opacity: 0,
          filter: "brightness(0.2)" 
        }, 
        { 
          rotateX: 0, 
          y: 0, 
          z: 0, 
          opacity: 1, 
          filter: "brightness(1)",
          ease: "none",
          transformOrigin: "bottom center" 
        }
      );

      tl.from(".reveal-item", {
        y: 60,
        opacity: 0,
        filter: "blur(15px)",
        stagger: 0.2,
        duration: 1.5,
        ease: "power3.out"
      }, "-=0.8");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen w-full bg-[#050505] overflow-hidden py-12 md:py-24 px-4 md:px-20"
      style={{ perspective: "3500px" }} 
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-orange-600/5 blur-[120px] md:blur-[180px] pointer-events-none"></div>

      <div 
        ref={pageRef}
        className="relative mx-auto w-full max-w-7xl min-h-[70vh] md:min-h-[85vh] bg-[#0a0a0a] rounded-[2rem] md:rounded-[3.5rem] border border-white/5 overflow-hidden shadow-[0_-60px_120px_rgba(0,0,0,1)] flex items-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 rounded-[2rem] md:rounded-[3.5rem] border-t border-white/10 pointer-events-none z-20"></div>

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 p-8 md:p-24 items-center">
          
          <div className="space-y-6 md:space-y-10 text-left">
            <div className="reveal-item">
              <div className="inline-flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-orange-500/5 border border-orange-500/10 mb-4">
                <span className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-orange-500 animate-pulse shadow-[0_0_10px_#f97316]"></span>
                <span className="text-[8px] md:text-[10px] font-black tracking-[0.3em] md:tracking-[0.4em] text-orange-400 uppercase">Student / Engineer</span>
              </div>
              <h2 className="text-4xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] md:leading-[0.85]">
                ENGINEERING <br /> <span className="text-gray-700">THE FUTURE.</span>
              </h2>
            </div>

            <div className="reveal-item space-y-4 md:space-y-6">
              <p className="text-gray-400 text-sm md:text-xl leading-relaxed font-light max-w-xl border-l-2 border-orange-500/20 pl-4 md:pl-8">
                I am a B.Tech CSE student at <span className="text-white font-medium">Shri Ram Institute of Technology</span> with a strong focus on modern frontend engineering and algorithmic problem-solving.
              </p>
              <p className="text-gray-500 text-xs md:text-lg leading-relaxed font-light max-w-xl pl-4 md:pl-8">
                My core stack includes <span className="text-white">React</span> for building scalable interfaces and <span className="text-orange-500 font-medium italic">C++</span> for mastering Data Structures and Algorithms.
              </p>
            </div>

            <div className="reveal-item flex items-center gap-8 md:gap-16 pt-4 md:pt-6">
              <div className="group cursor-default">
                <h4 className="text-white text-3xl md:text-5xl font-black tracking-tighter italic group-hover:text-orange-500 transition-colors">SRIT</h4>
                <p className="text-gray-600 text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] mt-1 font-bold italic italic">Jabalpur</p>
              </div>
              <div className="group cursor-default">
                <h4 className="text-white text-3xl md:text-5xl font-black tracking-tighter italic group-hover:text-orange-500 transition-colors">B.Tech</h4>
                <p className="text-gray-600 text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] mt-1 font-bold italic italic">Computer Science</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Circular Profile Image */}
          <div className="reveal-item hidden lg:flex justify-center items-center">
             <div className="relative w-full max-w-sm aspect-[3/4] bg-gradient-to-br from-white/[0.03] to-transparent rounded-[3rem] border border-white/5 flex flex-col items-center justify-center group shadow-2xl overflow-hidden p-10 text-center">
                
                {/* Image Container with Hover Animation */}
                <div className="w-48 h-48 rounded-full border border-white/10 flex items-center justify-center relative transition-transform duration-1000 group-hover:scale-105 mb-8 overflow-hidden">
                   <div className="absolute inset-0 bg-orange-500/10 opacity-0 group-hover:opacity-100 blur-3xl transition-opacity"></div>
                   
                   {/* Using your imported IMG variable here */}
                   <img 
                    src={IMG} 
                    alt="Prafull Singh" 
                    className="w-full h-full object-cover rounded-full grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                   />
                </div>

                <div className="space-y-4">
                  <h4 className="text-white text-xl font-bold tracking-tight">Technical Stack</h4>
                  <div className="flex flex-wrap justify-center gap-2">
                    {['React', 'C++', 'DSA', 'Tailwind'].map((skill) => (
                      <span key={skill} className="text-[8px] px-3 py-1 border border-white/10 rounded-full text-white/40 group-hover:border-orange-500/30 transition-colors uppercase font-bold tracking-widest">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute bottom-10 opacity-20">
                   <p className="text-white text-[9px] font-black uppercase tracking-[0.4em]">Batch 2024-2028</p>
                </div>
             </div>
          </div>
        </div>

        <div className="absolute bottom-[-5%] left-[-5%] text-[30vw] font-black text-white/[0.015] select-none pointer-events-none uppercase italic hidden md:block">
          Prafull
        </div>
      </div>

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.06] pointer-events-none"></div>
    </section>
  );
};

export default About;