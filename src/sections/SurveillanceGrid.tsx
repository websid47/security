import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScanFace, Database, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const threats = [
  {
    icon: ScanFace,
    title: 'FACIAL RECOGNITION',
    description: 'Your face is a barcode. Every camera captures your biometric signature, creating a permanent record of your movements.',
    image: '/facial-recognition.jpg',
  },
  {
    icon: Database,
    title: 'METADATA LEAKS',
    description: 'They don\'t need the message, just the time and place. Metadata reveals more than content ever could.',
    image: '/metadata-leaks.jpg',
  },
  {
    icon: MapPin,
    title: 'LOCATION TRACKING',
    description: 'Your digital footprint is a breadcrumb trail. Every step you take is logged, analyzed, and sold.',
    image: '/location-tracking.jpg',
  },
];

export default function SurveillanceGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const scannerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const scanner = scannerRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!section || !scanner || !title || cards.length === 0) return;

    // Scroll-triggered animation
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 1,
      }
    });

    // Title animation
    scrollTl.fromTo(title,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.2 }
    );

    // Scanner line animation
    scrollTl.fromTo(scanner,
      { left: '-10%' },
      { left: '110%', duration: 0.6, ease: 'none' },
      0.1
    );

    // Cards staggered reveal
    cards.forEach((card, index) => {
      scrollTl.fromTo(card,
        { y: 100, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.2 },
        0.2 + index * 0.1
      );
    });

    // Exit animation
    scrollTl.to(title,
      { y: -50, opacity: 0, duration: 0.2 },
      0.8
    );
    cards.forEach((card) => {
      scrollTl.to(card,
        { y: -80, opacity: 0, duration: 0.2 },
        0.8
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars.trigger === section) st.kill();
      });
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-screen bg-alert-dark overflow-hidden z-30"
    >
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: 'url(/server-room.jpg)' }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Scanner line */}
      <div 
        ref={scannerRef}
        className="absolute top-0 w-[2px] h-full bg-alert-red"
        style={{
          boxShadow: '0 0 20px #FF2A2A, 0 0 40px #FF2A2A, 0 0 60px #FF2A2A',
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        {/* Title */}
        <h2 
          ref={titleRef}
          className="font-heading font-bold text-display-xs text-white text-center mb-16"
        >
          THE <span className="text-alert-red">SURVEILLANCE</span> STATE
        </h2>

        {/* Threat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
          {threats.map((threat, index) => (
            <div
              key={threat.title}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="threat-card group cursor-pointer"
            >
              {/* Card image */}
              <div className="relative h-48 mb-6 overflow-hidden rounded-lg">
                <img
                  src={threat.image}
                  alt={threat.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <threat.icon className="absolute bottom-4 left-4 w-8 h-8 text-alert-red" />
              </div>

              {/* Card content */}
              <h3 className="font-heading text-xl font-bold text-white mb-3 group-hover:text-alert-red transition-colors">
                {threat.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {threat.description}
              </p>

              {/* Scanning effect on hover */}
              <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-alert-red to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </div>
            </div>
          ))}
        </div>

        {/* Warning text */}
        <div className="mt-12 text-center">
          <p className="text-alert-red text-sm tracking-widest uppercase animate-pulse">
            ⚠ You are being watched ⚠
          </p>
        </div>
      </div>

      {/* Corner scan indicators */}
      <div className="absolute top-8 left-8 flex items-center gap-2">
        <div className="w-3 h-3 bg-alert-red rounded-full animate-pulse" />
        <span className="text-xs text-white/50 uppercase tracking-wider">Scanning Active</span>
      </div>
      <div className="absolute top-8 right-8 text-xs text-white/50 uppercase tracking-wider">
        Grid Sector 7G
      </div>

      {/* Vignette */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(5,5,5,0.9) 100%)',
        }}
      />
    </section>
  );
}
