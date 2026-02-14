import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Connect = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Big Text Zoom & Fade Animation
      gsap.fromTo(textRef.current, 
        { scale: 0.8, opacity: 0, y: 100 },
        { 
          scale: 1, 
          opacity: 1, 
          y: 0,
          duration: 2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: 2
          }
        }
      );

      // 2. Links Stagger Entrance
      gsap.from(".connect-item", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".connect-grid",
          start: "top 90%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Yahan apne real links daal do bhai
  const socials = [
    { name: 'LinkedIn', url: 'www.linkedin.com/in/prafull-singh' },
    { name: 'GitHub', url: 'https://github.com/code-prafull?tab=repositories' },
    { name: 'Twitter', url: 'https://twitter.com/Prafull002' },
    { name: 'Instagram', url: 'https://instagram.com/prafull.rajput_o7__' }
  ];

  return (
    <section 
      ref={containerRef} 
      id="contact"
      className="relative min-h-screen bg-[#050505] pt-32 pb-10 px-6 md:px-20 overflow-hidden flex flex-col justify-between"
    >
      {/* Background Cinematic Glow */}
      <div className="absolute -bottom-20 -right-20 w-[600px] h-[600px] bg-orange-600/[0.03] blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full">
        {/* BIG SECTION HEADER */}
        <div className="mb-24 md:mb-40">
          <h4 className="text-orange-500 font-bold tracking-[0.5em] text-[10px] uppercase mb-8">/ Ready to build?</h4>
          <div className="overflow-hidden">
            <h2 
              ref={textRef}
              className="text-[14vw] md:text-[11vw] font-black text-white leading-[0.8] tracking-tighter uppercase"
            >
              LET'S <br /> <span className="text-gray-800">START.</span>
            </h2>
          </div>
        </div>

        {/* CONNECT GRID */}
        <div className="connect-grid grid grid-cols-1 md:grid-cols-3 gap-16 border-t border-white/5 pt-16">
          
          {/* Socials */}
          <div className="connect-item space-y-8">
            <h5 className="text-gray-600 text-[10px] font-bold tracking-[0.3em] uppercase">Socials</h5>
            <div className="flex flex-col gap-4">
              {socials.map((social) => (
                <a 
                  key={social.name} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 text-xl md:text-2xl font-medium text-white/70 hover:text-orange-500 transition-all duration-300"
                >
                  <span className="w-0 h-[1px] bg-orange-500 group-hover:w-8 transition-all duration-500"></span>
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Email/Direct */}
          <div className="connect-item space-y-8">
            <h5 className="text-gray-600 text-[10px] font-bold tracking-[0.3em] uppercase">Direct</h5>
            <div className="space-y-4">
              <a href="mailto:prafull.singh.cs@gmail.com" className="block text-xl md:text-2xl lg:text-2xl font-black text-white hover:text-orange-500 transition-colors break-words">
                prafull.singh.cs@gmail.com
              </a>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[280px]">
                Currently open for Full-Stack roles & Mastering Data Structures & Algorithms.
              </p>
            </div>
          </div>

          {/* Location & Status */}
          <div className="connect-item space-y-8">
            <h5 className="text-gray-600 text-[10px] font-bold tracking-[0.3em] uppercase">Location</h5>
            <div className="space-y-3">
              <p className="text-xl md:text-2xl font-medium text-white tracking-tight">Jabalpur, India</p>
              <div className="flex items-center gap-3 bg-white/5 w-fit px-4 py-2 rounded-full border border-white/5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]"></span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-white/50">Available for hire</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SUB-FOOTER */}
      <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[9px] font-bold tracking-[0.3em] text-gray-600 uppercase">
          © 2026 PRAFULL
        </p>
        <div className="flex flex-col md:flex-row items-center gap-8">
            <button 
              onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
              className="text-[9px] font-bold tracking-[0.3em] text-white/40 hover:text-orange-500 transition-colors uppercase"
            >
              Back to top ↑
            </button>
            <p className="text-[9px] font-bold tracking-[0.3em] text-white/40 uppercase text-center md:text-right">
              SHRI RAM INSTITUTE OF TECHNOLOGY, Jabalpur
            </p>
        </div>
      </div>

      {/* Grainy Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none"></div>
    </section>
  );
};

export default Connect;