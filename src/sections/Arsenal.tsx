import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, MessageSquare, Globe, Lock, Eye, Fingerprint } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const tools = [
  {
    icon: Shield,
    name: 'VPN',
    description: 'Mask your origin. Encrypt your connection. Become invisible to prying eyes.',
    features: ['IP Masking', 'Encryption', 'No Logs'],
    color: '#FF2A2A',
  },
  {
    icon: MessageSquare,
    name: 'SIGNAL',
    description: 'Encrypt your voice. Secure your messages. Own your conversations.',
    features: ['End-to-End', 'Open Source', 'Disappearing'],
    color: '#00ff88',
  },
  {
    icon: Globe,
    name: 'TOR',
    description: 'Disappear completely. Browse anonymously. Leave no trace behind.',
    features: ['Onion Routing', 'Anonymous', 'Decentralized'],
    color: '#7d4698',
  },
  {
    icon: Lock,
    name: 'PASSWORD MANAGER',
    description: 'One master key. Unique passwords everywhere. Fortress-level security.',
    features: ['Encryption', 'Generator', 'Auto-Fill'],
    color: '#ff9500',
  },
  {
    icon: Eye,
    name: 'AD BLOCKER',
    description: 'Stop the trackers. Block the ads. Reclaim your attention.',
    features: ['Tracker Block', 'Malware Filter', 'Faster Browsing'],
    color: '#00d4ff',
  },
  {
    icon: Fingerprint,
    name: '2FA AUTHENTICATOR',
    description: 'Double the locks. Half the risk. Protect what matters.',
    features: ['Time-Based', 'Backup Codes', 'Biometric'],
    color: '#ff006e',
  },
];

export default function Arsenal() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!section || !title || cards.length === 0) return;

    // Title animation
    gsap.fromTo(title,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        },
      }
    );

    // Cards staggered animation
    cards.forEach((card, index) => {
      gsap.fromTo(card,
        { y: 80, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
          },
        }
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
      className="relative w-full min-h-screen bg-alert-dark py-20 z-40"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-alert-red/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className="font-heading font-bold text-display-xs text-white mb-4"
          >
            ARM <span className="text-alert-red">YOURSELF</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            The tools of digital self-defense. Equip yourself with the weapons 
            to fight back against surveillance.
          </p>
        </div>

        {/* Tools grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <div
              key={tool.name}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="tool-card group relative"
            >
              {/* Glow effect on hover */}
              <div 
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at center, ${tool.color}20 0%, transparent 70%)`,
                }}
              />

              {/* Icon */}
              <div 
                className="relative w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ 
                  background: `linear-gradient(135deg, ${tool.color}30 0%, ${tool.color}10 100%)`,
                  border: `1px solid ${tool.color}50`,
                }}
              >
                <tool.icon 
                  className="w-8 h-8 transition-colors duration-300"
                  style={{ color: tool.color }}
                />
              </div>

              {/* Content */}
              <h3 className="font-heading text-xl font-bold text-white mb-3 text-center group-hover:text-alert-red transition-colors">
                {tool.name}
              </h3>
              <p className="text-white/60 text-sm text-center mb-6 leading-relaxed">
                {tool.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap justify-center gap-2">
                {tool.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 text-xs uppercase tracking-wider rounded-full"
                    style={{ 
                      background: `${tool.color}15`,
                      color: tool.color,
                      border: `1px solid ${tool.color}30`,
                    }}
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Status indicator */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <div 
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: tool.color }}
                />
                <span className="text-[10px] uppercase tracking-wider" style={{ color: tool.color }}>
                  Active
                </span>
              </div>

              {/* Border animation */}
              <div 
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  border: `1px solid ${tool.color}`,
                  boxShadow: `0 0 20px ${tool.color}30`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-white/40 text-sm mb-4">
            These tools are your digital armor. Use them wisely.
          </p>
          <div className="inline-flex items-center gap-2 text-alert-red text-sm">
            <div className="w-2 h-2 bg-alert-red rounded-full animate-pulse" />
            <span className="uppercase tracking-widest">Protection Level: Maximum</span>
          </div>
        </div>
      </div>
    </section>
  );
}
