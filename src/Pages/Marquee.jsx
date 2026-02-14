import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Marquee = () => {
  const marqueeRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    // 1. Smooth Infinite Loop
    const loop = gsap.to(".marquee-track", {
      xPercent: -50,
      repeat: -1,
      duration: 25,
      ease: "none",
    });

    // 2. Scroll Velocity & Skew (Professional Detail)
    // Jab aap scroll karoge, text thoda tircha (skew) hoga
    ScrollTrigger.create({
      trigger: marqueeRef.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        const skew = velocity / 200; // Skew intensity
        const timeScale = 1 + Math.abs(velocity / 1000);

        gsap.to(loop, { timeScale: timeScale, duration: 0.5 });
        gsap.to(".marquee-item", { skewX: skew, duration: 0.5, ease: "power3.out" });
      }
    });

    // 3. Magnetic Hover Effect
    const handleMouseEnter = () => gsap.to(loop, { timeScale: 0.3, duration: 0.8 });
    const handleMouseLeave = () => {
        gsap.to(loop, { timeScale: 1, duration: 0.8 });
        gsap.to(".marquee-item", { skewX: 0, duration: 0.5 });
    };

    const container = marqueeRef.current;
    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const techs = ['REACT', 'GSAP', 'TAILWIND', 'NODE JS', 'MONGODB', 'SYSTEM DESIGN', 'THREE.JS'];

  return (
    <section 
      ref={marqueeRef} 
      className="relative w-full py-16 md:py-28 bg-[#050505] overflow-hidden border-y border-white/[0.02]"
    >
      {/* 4. MOTION BLUR GRADIENTS (Premium Look) */}
      <div className="absolute inset-y-0 left-0 w-[15%] md:w-[25%] bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-[15%] md:w-[25%] bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none"></div>

      {/* 5. FLOATING ACCENT GLOW (Behind Text) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1/2 bg-orange-600/5 blur-[120px] pointer-events-none"></div>

      <div className="marquee-track flex whitespace-nowrap w-fit">
        {[1, 2].map((_, i) => (
          <div key={i} className="flex items-center">
            {techs.map((tech, index) => (
              <div key={index} className="marquee-item flex items-center px-8 md:px-16 transition-transform duration-500">
                <h2 
                  className="text-[12vw] md:text-[7vw] font-black leading-none tracking-tighter text-transparent select-none"
                  style={{ 
                    WebkitTextStroke: "1px rgba(255,255,255,0.06)",
                    fontFamily: "'Inter', sans-serif"
                  }}
                >
                  {tech}
                </h2>
                {/* 6. GLOWING DOT INDICATOR */}
                <div className="relative mx-12 md:mx-24">
                   <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-orange-500 shadow-[0_0_20px_#f97316]"></div>
                   <div className="absolute inset-0 w-full h-full bg-orange-500 rounded-full animate-ping opacity-20"></div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* 7. FILM GRAIN OVERLAY */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none"></div>
    </section>
  );
};

export default Marquee;