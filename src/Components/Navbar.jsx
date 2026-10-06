import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import Ham from './assets/icons8-menu-50.png'

gsap.registerPlugin(ScrollToPlugin)

function Navbar() {
  const navRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(navRef.current,
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
      );
    }, navRef);
    return () => ctx.revert();
  }, []);

  const handleNavClick = (targetId) => {
    setIsMenuOpen(false);
    gsap.to(window, {
      duration: 1.5,
      scrollTo: { y: targetId, offsetY: 70 },
      ease: "power4.inOut"
    });
  };

  // Yahan Services link already configured hai
  const navItems = [
    { name: 'Work', id: '#work' },
    { name: 'About', id: '#about' },
    { name: 'Services', id: '#services' } // This links to Services section
  ];

  return (
    <>
      <nav ref={navRef} className="fixed top-0 left-0 right-0 z-[110] w-full">
        <div className="absolute inset-0 bg-[#050505]/60 backdrop-blur-md border-b border-white/[0.05]"></div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-12 flex justify-between items-center py-4 md:py-7">

          {/* BRANDING */}
          <div onClick={() => handleNavClick('#home')} className="flex items-center gap-2 md:gap-3 cursor-pointer shrink-0">
            <h2 className="text-xs md:text-base font-black tracking-[0.2em] md:tracking-[0.3em] text-white uppercase">
              PRAFULL
            </h2>
            <span className="h-3 w-[1px] bg-white/20"></span>
            <div className="flex items-center gap-1">
              <span className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
              <span className="text-[8px] md:text-[9px] uppercase tracking-[0.1em] text-gray-400 font-bold">Online</span>
            </div>
          </div>

          {/* DESKTOP LINKS */}
          <div className="flex items-center gap-3 md:gap-10">
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.id)}
                  className="relative text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400 hover:text-white transition-colors group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-orange-500 transition-all duration-500 group-hover:w-full"></span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 md:gap-4">
              <button
                onClick={() => handleNavClick('#contact')}
                className="hidden sm:block text-[10px] font-bold tracking-[0.2em] uppercase px-6 py-2.5 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all duration-500"
              >
                Contact
              </button>

              {/* HAMBURGER */}
              <div
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-1.5 md:p-2 rounded-full bg-white/70 transition-all duraction-500 hover:bg-white/10 transition-colors cursor-pointer active:scale-95 shrink-0 z-[120]"
              >
                <img
                  src={Ham}
                  className={`h-5 w-5 md:h-6 md:w-6 invert opacity-80 transition-transform duration-500 ${isMenuOpen ? 'rotate-90' : 'rotate-0'}`}
                  alt="menu"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`fixed inset-0 bg-[#050505] z-[105] flex flex-col items-center justify-center gap-8 transition-all duration-700 ease-in-out ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => handleNavClick(item.id)}
            className="text-4xl font-black text-white uppercase tracking-tighter hover:text-orange-500 transition-colors"
          >
            {item.name}
          </button>
        ))}
        <button onClick={() => handleNavClick('#contact')} className="text-xl font-bold text-orange-500 uppercase tracking-widest mt-4">
          Let's Talk
        </button>
      </div>
    </>
  )
}

export default Navbar
