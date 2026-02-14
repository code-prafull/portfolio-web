import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Home = () => {
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const contentRef = useRef(null);
  const bgTextRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const glow = glowRef.current;
    const bgText = bgTextRef.current;

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    
    tl.fromTo(".anim-up", 
      { opacity: 0, y: 60 }, 
      { opacity: 1, y: 0, duration: 1.5, stagger: 0.2, delay: 0.5 }
    );

    if (window.innerWidth >= 768) {
      const xTo = gsap.quickTo(glow, "x", { duration: 0.8, ease: "power3.out" });
      const yTo = gsap.quickTo(glow, "y", { duration: 0.8, ease: "power3.out" });

      const handleMouseMove = (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        xTo(x);
        yTo(y);

        gsap.to(bgText, {
          x: (x - rect.width / 2) * 0.02,
          y: (y - rect.height / 2) * 0.02,
          duration: 1
        });
      };

      container.addEventListener("mousemove", handleMouseMove);
      return () => container.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#050505] overflow-hidden flex flex-col justify-center px-6 md:px-20 cursor-default"
    >
      {/* 1. LARGE BACKGROUND TEXT */}
      <div 
        ref={bgTextRef}
        className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
      >
        {/* Adjusted mobile font size to 20vw to prevent overflow */}
        <h2 className="text-[20vw] md:text-[25vw] font-black text-white/[0.02] tracking-tighter uppercase">
          PRAFULL
        </h2>
      </div>

      {/* 2. THE CINEMATIC GLOW */}
      <div 
        ref={glowRef}
        className="hidden md:block pointer-events-none absolute top-0 left-0 w-[600px] h-[600px] -ml-[300px] -mt-[300px] rounded-full z-0 transition-opacity duration-1000 opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(255,100,0,0.4) 0%, rgba(255,50,0,0) 70%)",
          filter: "blur(100px)",
          mixBlendMode: "screen"
        }}
      ></div>

      {/* 3. CONTENT AREA */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="anim-up mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
            <span className="text-[10px] font-bold tracking-[0.3em] text-white/70 uppercase">Available for Hire</span>
          </div>
        </div>

        {/* Fixed: text-[12vw] and tracking-tight for mobile to stop overflow */}
        <h2 className="anim-up text-[12vw] md:text-[8.5vw] font-black text-white leading-[0.85] tracking-tight md:tracking-tighter">
           DEVELOPER <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">
            & DESIGNER
          </span>
        </h2>

        <div className="anim-up mt-10 flex flex-col md:flex-row md:items-center gap-8">
          <p className="text-gray-500 text-base md:text-[15px] max-w-xl leading-relaxed border-l border-white/10 pl-6">
            Crafting high-end digital products with a focus on <br className="hidden md:block"/> 
            <span className="text-white italic">cinematic aesthetics</span> and clean architecture.
          </p>
        </div>

        <div className="anim-up mt-12 flex items-center gap-6">
          <button className="group relative px-8 py-4 md:px-10 md:py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95">
            <span  className="relative z-10 text-xs tracking-[0.2em]"><a href="#services">VIEW WORK</a></span>
          </button>
          
          <button className="hidden md:block group text-[10px] font-bold tracking-[0.3em] text-white/50 hover:text-white transition-colors uppercase">
            SCROLL TO EXPLORE
            <div className="h-[1px] w-0 group-hover:w-full bg-orange-500 transition-all duration-500 mt-1"></div>
          </button>
        </div>
      </div>

      {/* 4. SCROLL INDICATOR */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 opacity-20">
        <div className="w-[20px] h-[35px] border-2 border-white rounded-full flex justify-center p-1">
          <div className="w-[2px] h-[6px] bg-white rounded-full animate-bounce"></div>
        </div>
      </div>

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04] pointer-events-none"></div>
    </section>
  );
};

export default Home;
