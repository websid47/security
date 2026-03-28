import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyeRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const subTextRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    const eye = eyeRef.current;
    const text = textRef.current;
    const subText = subTextRef.current;
    if (!section || !eye || !text || !subText) return;

    // Initial reveal animation
    const tl = gsap.timeline();
    tl.fromTo(eye, 
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: 'power3.out' }
    )
    .fromTo(text,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
      '-=0.8'
    )
    .fromTo(subText,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    );

    // Scroll-triggered animation
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: 1,
      }
    });

    scrollTl
      .to(eye, {
        scale: 1.3,
        filter: 'blur(10px)',
        opacity: 0.3,
        duration: 1,
      })
      .to(text, {
        y: -100,
        opacity: 0,
        duration: 1,
      }, 0)
      .to(subText, {
        y: -80,
        opacity: 0,
        duration: 1,
      }, 0);

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  // Mouse tracking for eye movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (eyeRef.current) {
      gsap.to(eyeRef.current, {
        x: mousePos.x,
        y: mousePos.y,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  }, [mousePos]);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-screen bg-alert-dark overflow-hidden z-10"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      
      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay" />

      {/* Eye image */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          ref={eyeRef}
          src="/eye-iris.jpg"
          alt="Surveillance Eye"
          className="w-[50vh] h-[50vh] object-cover rounded-full"
          style={{
            boxShadow: '0 0 100px rgba(255, 42, 42, 0.3), 0 0 200px rgba(255, 42, 42, 0.1)',
          }}
        />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 h-full flex flex-col items-center justify-end pb-20">
        {/* Main heading */}
        <div ref={textRef} className="text-center mb-4">
          <h1 
            className="font-heading font-bold text-display text-white mix-blend-difference"
            style={{ textShadow: '0 0 40px rgba(255, 42, 42, 0.5)' }}
          >
            PRIVACY
          </h1>
        </div>

        {/* Subheading */}
        <div ref={subTextRef} className="text-center mb-12">
          <p className="font-heading text-2xl md:text-4xl text-white/90 tracking-widest">
            IS NOT A CRIME
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-white/50 tracking-widest uppercase">Descend</span>
          <ChevronDown className="w-6 h-6 text-alert-red" />
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-alert-red/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-alert-red/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-alert-red/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-alert-red/30" />
    </section>
  );
}
