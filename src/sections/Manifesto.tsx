import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, AlertTriangle, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const form = formRef.current;
    const stats = statsRef.current;
    if (!section || !title || !form || !stats) return;

    // Title animation
    gsap.fromTo(title,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
        },
      }
    );

    // Form animation
    gsap.fromTo(form,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
        },
      }
    );

    // Stats animation
    gsap.fromTo(stats,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 50%',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars.trigger === section) st.kill();
      });
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // Reset after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen bg-alert-red z-60 overflow-hidden"
    >
      {/* Noise texture */}
      <div className="absolute inset-0 noise-overlay opacity-10" />

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px',
        }}
      />

      {/* Warning stripes */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-repeating-linear-gradient" 
        style={{
          background: 'repeating-linear-gradient(45deg, #000 0, #000 10px, transparent 10px, transparent 20px)',
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-repeating-linear-gradient"
        style={{
          background: 'repeating-linear-gradient(45deg, #000 0, #000 10px, transparent 10px, transparent 20px)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col items-center justify-center py-20 px-4">
        {/* Alert icon */}
        <div className="mb-8 animate-pulse">
          <AlertTriangle className="w-16 h-16 text-black" />
        </div>

        {/* Main title */}
        <h2 
          ref={titleRef}
          className="font-heading font-bold text-display-sm text-black text-center mb-6"
        >
          JOIN THE
          <br />
          RESISTANCE
        </h2>

        {/* Subtitle */}
        <p className="text-black/80 text-lg md:text-xl text-center max-w-2xl mb-12">
          The war for privacy is not lost. Every encrypted message, every blocked tracker, 
          every informed citizen is a victory. Stand with us.
        </p>

        {/* Email form */}
        <form 
          ref={formRef}
          onSubmit={handleSubmit}
          className="w-full max-w-md mb-16"
        >
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              disabled={submitted}
              className="w-full px-6 py-4 bg-black text-white placeholder-white/40 border-2 border-black focus:outline-none focus:border-white transition-colors text-center"
            />
            <button
              type="submit"
              disabled={submitted}
              className="mt-4 w-full px-6 py-4 bg-black text-alert-red font-heading font-bold text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-50"
            >
              {submitted ? (
                <span className="flex items-center justify-center gap-2">
                  <Check className="w-5 h-5" />
                  SECURED
                </span>
              ) : (
                'SECURE MY INBOX'
              )}
            </button>
          </div>
        </form>

        {/* Stats */}
        <div 
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl w-full"
        >
          <div className="text-center">
            <div className="font-heading text-4xl md:text-5xl font-bold text-black">50K+</div>
            <div className="text-black/60 text-xs uppercase tracking-wider mt-2">Privacy Warriors</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-4xl md:text-5xl font-bold text-black">1M+</div>
            <div className="text-black/60 text-xs uppercase tracking-wider mt-2">Messages Encrypted</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-4xl md:text-5xl font-bold text-black">0</div>
            <div className="text-black/60 text-xs uppercase tracking-wider mt-2">Data Breaches</div>
          </div>
          <div className="text-center">
            <div className="font-heading text-4xl md:text-5xl font-bold text-black">100%</div>
            <div className="text-black/60 text-xs uppercase tracking-wider mt-2">Committed</div>
          </div>
        </div>

        {/* Footer message */}
        <div className="mt-16 flex items-center gap-4">
          <Shield className="w-6 h-6 text-black" />
          <span className="text-black/60 text-sm">
            Your email is encrypted and never shared. Ever.
          </span>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-20 h-20 border-l-4 border-t-4 border-black/30" />
      <div className="absolute top-8 right-8 w-20 h-20 border-r-4 border-t-4 border-black/30" />
      <div className="absolute bottom-8 left-8 w-20 h-20 border-l-4 border-b-4 border-black/30" />
      <div className="absolute bottom-8 right-8 w-20 h-20 border-r-4 border-b-4 border-black/30" />
    </section>
  );
}
