import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Project = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".project-card");
      
      cards.forEach((card) => {
        gsap.fromTo(card, 
          { y: 100, opacity: 0, rotateX: -10 }, 
          { 
            y: 0, 
            opacity: 1, 
            rotateX: 0,
            duration: 1.5, 
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 50%",
              scrub: 1, 
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      title: "SIH DBT & AADHAAR",
      category: "Govt. Tech / Security",
      desc: "Smart India Hackathon project focusing on the technical discrepancy analysis between DBT and Aadhaar data structures.",
      color: "from-orange-500/20",
      live: "https://adharcard-vs-dbt.netlify.app/",
      github: "https://github.com/code-prafull/DBT-vs-ADHAR"
    },
    {
      title: "SHOW-DEKHO",
      category: "Video Engineering / React",
      desc: "A high-performance custom Video Player built for immersive viewing experiences with seamless UI controls.",
      color: "from-blue-500/20",
      live: "",
      github: "https://github.com/code-prafull?tab=repositories"
    },
    {
      title: "TWITTER CLONE",
      category: "Full-Stack / Real-time",
      desc: "A scalable social media architecture featuring real-time tweets, user authentication, and interactive feeds.",
      color: "from-sky-500/20",
      live: "https://x-twiteclone.netlify.app/",
      github: "https://github.com/code-prafull/Twitter-Clone?tab=readme-ov-file"
    }
  ];

  return (
    <section 
      ref={sectionRef} 
      id="work" 
      className="relative bg-[#050505] py-32 px-4 md:px-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-24">
          <h4 className="text-orange-500 font-bold tracking-[0.4em] text-[10px] uppercase mb-4">/ Portfolio</h4>
          <h2 className="text-5xl md:text-9xl font-black text-white tracking-tighter leading-none uppercase">
            SELECTED <br /> <span className="text-gray-800">PROJECTS.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`project-card group relative w-full aspect-[4/5] md:aspect-square bg-neutral-900/50 rounded-[2.5rem] border border-white/5 overflow-hidden flex flex-col justify-end p-8 md:p-12 transition-all duration-700 hover:border-white/10 ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className={`absolute inset-0 bg-gradient-to-t ${project.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
              
              <div className="absolute inset-0 z-0 bg-white/[0.02] mix-blend-overlay group-hover:scale-110 transition-transform duration-1000 ease-out"></div>

              <div className="relative z-10 space-y-4">
                <span className="text-orange-500 text-[10px] font-black tracking-[0.3em] uppercase">{project.category}</span>
                <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase leading-tight">{project.title}</h3>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-sm group-hover:text-gray-300 transition-colors">
                  {project.desc}
                </p>
                
                {/* ACTION BUTTONS */}
                <div className="pt-6 flex flex-wrap items-center gap-3">
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-5 py-2 rounded-full bg-white text-black text-[9px] font-bold tracking-widest uppercase hover:bg-orange-500 hover:text-white transition-all duration-500"
                    >
                      Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-5 py-2 rounded-full border border-white/10 text-white text-[9px] font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-500"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>

              <div className="absolute top-10 right-10 text-white/[0.03] text-8xl font-black italic select-none">
                0{index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-0 right-[-10%] text-[40vw] font-black text-white/[0.01] pointer-events-none uppercase italic">
        PROJECTS
      </div>
    </section>
  );
};

export default Project;