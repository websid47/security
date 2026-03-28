import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lock, Unlock, Key, FileKey } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const encryptionFacts = [
  {
    icon: Key,
    title: 'AES-256',
    description: 'Military-grade encryption standard. Unbreakable by brute force.',
  },
  {
    icon: FileKey,
    title: 'End-to-End',
    description: 'Only you and the recipient can read your messages.',
  },
  {
    icon: Lock,
    title: 'Zero Knowledge',
    description: 'Service providers cannot access your data. Ever.',
  },
];

export default function EncryptionLock() {
  const sectionRef = useRef<HTMLElement>(null);
  const lockRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const shackleRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const factsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const lock = lockRef.current;
    const dial = dialRef.current;
    const shackle = shackleRef.current;
    const title = titleRef.current;
    const facts = factsRef.current.filter(Boolean);
    if (!section || !lock || !dial || !shackle || !title || facts.length === 0) return;

    // Scroll-triggered animation
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          // Update unlock state based on scroll progress
          setIsUnlocked(self.progress > 0.6);
        },
      }
    });

    // Lock entrance
    scrollTl.fromTo(lock,
      { rotateX: 90, opacity: 0, scale: 0.8 },
      { rotateX: 0, opacity: 1, scale: 1, duration: 0.2 }
    );

    // Title entrance
    scrollTl.fromTo(title,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.2 },
      0.1
    );

    // Dial rotation
    scrollTl.fromTo(dial,
      { rotation: 0 },
      { rotation: 270, duration: 0.4, ease: 'none' },
      0.2
    );

    // Shackle unlock
    scrollTl.fromTo(shackle,
      { y: 0 },
      { y: -30, duration: 0.2, ease: 'power2.out' },
      0.5
    );

    // Facts reveal
    facts.forEach((fact, index) => {
      scrollTl.fromTo(fact,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.1 },
        0.4 + index * 0.05
      );
    });

    // Exit animation
    scrollTl.to(lock,
      { scale: 1.3, opacity: 0, duration: 0.2 },
      0.8
    );
    scrollTl.to(title,
      { y: -50, opacity: 0, duration: 0.2 },
      0.8
    );
    facts.forEach((fact) => {
      scrollTl.to(fact,
        { y: -30, opacity: 0, duration: 0.2 },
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
      className="relative w-full h-screen bg-alert-dark overflow-hidden z-50"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Binary rain effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-alert-red text-xs font-mono"
            style={{
              left: `${(i / 30) * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `fall ${5 + Math.random() * 5}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            {Array.from({ length: 20 }).map(() => Math.random() > 0.5 ? '1' : '0').join('')}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fall {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
      `}</style>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        {/* Lock visualization */}
        <div 
          ref={lockRef}
          className="relative mb-12"
          style={{ perspective: '1000px' }}
        >
          {/* Lock body */}
          <div className="relative w-48 h-56">
            {/* Shackle */}
            <div 
              ref={shackleRef}
              className="absolute -top-16 left-1/2 -translate-x-1/2 w-24 h-24 transition-all duration-500"
            >
              <div className="w-full h-full border-8 border-gray-400 rounded-t-full border-b-0" />
            </div>

            {/* Lock body */}
            <div 
              className="absolute bottom-0 w-full h-40 rounded-xl flex items-center justify-center transition-all duration-500"
              style={{
                background: 'linear-gradient(145deg, #2a2a2a 0%, #1a1a1a 100%)',
                boxShadow: isUnlocked 
                  ? '0 0 60px rgba(0, 255, 136, 0.5), inset 0 0 30px rgba(0, 255, 136, 0.1)'
                  : '0 0 60px rgba(255, 42, 42, 0.5), inset 0 0 30px rgba(255, 42, 42, 0.1)',
                border: `2px solid ${isUnlocked ? '#00ff88' : '#FF2A2A'}`,
              }}
            >
              {/* Keyhole */}
              <div className="relative">
                <div 
                  className="w-12 h-16 rounded-full flex items-center justify-center transition-all duration-500"
                  style={{
                    background: isUnlocked 
                      ? 'radial-gradient(circle, #00ff88 0%, #00ff8840 100%)'
                      : 'radial-gradient(circle, #FF2A2A 0%, #FF2A2A40 100%)',
                    boxShadow: isUnlocked
                      ? '0 0 30px #00ff88'
                      : '0 0 30px #FF2A2A',
                  }}
                >
                  {isUnlocked ? (
                    <Unlock className="w-6 h-6 text-black" />
                  ) : (
                    <Lock className="w-6 h-6 text-black" />
                  )}
                </div>
              </div>

              {/* Dial */}
              <div 
                ref={dialRef}
                className="absolute -right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-2 border-gray-500 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(145deg, #3a3a3a 0%, #2a2a2a 100%)',
                }}
              >
                <div className="w-1 h-4 bg-alert-red rounded-full" />
              </div>
            </div>
          </div>

          {/* Status indicator */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <div 
              className={`w-2 h-2 rounded-full animate-pulse ${isUnlocked ? 'bg-green-500' : 'bg-alert-red'}`}
            />
            <span className={`text-xs uppercase tracking-wider ${isUnlocked ? 'text-green-500' : 'text-alert-red'}`}>
              {isUnlocked ? 'ENCRYPTED' : 'LOCKED'}
            </span>
          </div>
        </div>

        {/* Title */}
        <h2 
          ref={titleRef}
          className="font-heading font-bold text-display-xs text-white text-center mb-8"
        >
          ENCRYPT <span className={isUnlocked ? 'text-green-500' : 'text-alert-red'}>EVERYTHING</span>
        </h2>

        {/* Subtitle */}
        <p className="text-white/60 text-center max-w-xl mb-12">
          If it&apos;s not encrypted, it&apos;s public. Your data deserves fortress-level protection.
        </p>

        {/* Encryption facts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
          {encryptionFacts.map((fact, index) => (
            <div
              key={fact.title}
              ref={(el) => { factsRef.current[index] = el; }}
              className="glass rounded-lg p-6 text-center group hover:border-alert-red/50 transition-colors"
            >
              <fact.icon className="w-8 h-8 text-alert-red mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="font-heading text-lg font-bold text-white mb-2">
                {fact.title}
              </h4>
              <p className="text-white/50 text-sm">
                {fact.description}
              </p>
            </div>
          ))}
        </div>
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
