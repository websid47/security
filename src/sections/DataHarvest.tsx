import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

export default function DataHarvest() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subTextRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const title = titleRef.current;
    const subText = subTextRef.current;
    const image = imageRef.current;
    if (!section || !canvas || !title || !subText || !image) return;

    // Set up canvas
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles
    const particleCount = 80;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    particlesRef.current = [];
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 3 + 1,
        color: Math.random() > 0.5 ? '#FF2A2A' : '#ffffff',
      });
    }

    // Animation loop
    let speedMultiplier = 1;
    const animate = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle) => {
        // Move towards center (the siphon)
        const dx = centerX - particle.x;
        const dy = centerY - particle.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist > 100) {
          particle.vx += (dx / dist) * 0.1 * speedMultiplier;
          particle.vy += (dy / dist) * 0.1 * speedMultiplier;
        }

        // Apply velocity
        particle.x += particle.vx * speedMultiplier;
        particle.y += particle.vy * speedMultiplier;

        // Damping
        particle.vx *= 0.98;
        particle.vy *= 0.98;

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();

        // Draw trail
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(particle.x - particle.vx * 5, particle.y - particle.vy * 5);
        ctx.strokeStyle = `${particle.color}40`;
        ctx.stroke();
      });

      animationRef.current = requestAnimationFrame(animate);
    };
    animate();

    // Scroll-triggered animations
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          // Increase particle speed based on scroll progress
          speedMultiplier = 1 + self.progress * 4;
        },
      }
    });

    scrollTl
      .fromTo(title,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3 }
      )
      .fromTo(subText,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3 },
        0.1
      )
      .fromTo(image,
        { scale: 0.8, opacity: 0, rotation: -10 },
        { scale: 1, opacity: 1, rotation: 0, duration: 0.4 },
        0
      )
      .to(title,
        { y: -100, opacity: 0, duration: 0.3 },
        0.7
      )
      .to(subText,
        { y: -50, opacity: 0, duration: 0.3 },
        0.7
      )
      .to(image,
        { scale: 1.5, opacity: 0, rotation: 10, duration: 0.3 },
        0.7
      );

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars.trigger === section) st.kill();
      });
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-screen bg-alert-dark overflow-hidden z-20"
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Center content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center">
        {/* Data siphon image */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <img
            ref={imageRef}
            src="/data-siphon.jpg"
            alt="Data Siphon"
            className="w-[40vh] h-[40vh] object-contain opacity-80"
            style={{
              filter: 'drop-shadow(0 0 50px rgba(255, 42, 42, 0.5))',
            }}
          />
        </div>

        {/* Title */}
        <h2 
          ref={titleRef}
          className="font-heading font-bold text-display-sm text-white text-center z-20"
          style={{ textShadow: '0 0 40px rgba(255, 42, 42, 0.8)' }}
        >
          YOUR DATA IS
          <br />
          <span className="text-alert-red">THE PRODUCT</span>
        </h2>

        {/* Subtext */}
        <p 
          ref={subTextRef}
          className="mt-8 text-lg md:text-xl text-white/70 text-center max-w-2xl px-4 z-20"
        >
          Every click. Every like. Every search. Sold to the highest bidder.
        </p>

        {/* Data stats */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-12 z-20">
          <div className="text-center">
            <div className="font-heading text-4xl md:text-5xl text-alert-red font-bold">2.5B</div>
            <div className="text-xs text-white/50 uppercase tracking-wider mt-2">Data Points/Day</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-4xl md:text-5xl text-alert-red font-bold">$200B</div>
            <div className="text-xs text-white/50 uppercase tracking-wider mt-2">Industry Value</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-4xl md:text-5xl text-alert-red font-bold">99%</div>
            <div className="text-xs text-white/50 uppercase tracking-wider mt-2">Data Sold</div>
          </div>
        </div>
      </div>

      {/* Vignette overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(5,5,5,0.8) 100%)',
        }}
      />
    </section>
  );
}
