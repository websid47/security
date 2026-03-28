import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import DataHarvest from './sections/DataHarvest';
import SurveillanceGrid from './sections/SurveillanceGrid';
import Arsenal from './sections/Arsenal';
import EncryptionLock from './sections/EncryptionLock';
import Manifesto from './sections/Manifesto';
import Footer from './sections/Footer';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorTrailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Custom cursor (desktop only)
    const cursor = cursorRef.current;
    const trail = cursorTrailRef.current;
    if (!cursor || !trail) return;

    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) {
      cursor.style.display = 'none';
      trail.style.display = 'none';
      return;
    }

    let mouseX = 0;
    let mouseY = 0;
    let trailX = 0;
    let trailY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      gsap.to(cursor, {
        x: mouseX - 10,
        y: mouseY - 10,
        duration: 0.1,
        ease: 'power2.out',
      });
    };

    const animateTrail = () => {
      trailX += (mouseX - trailX) * 0.1;
      trailY += (mouseY - trailY) * 0.1;
      
      gsap.set(trail, {
        x: trailX - 4,
        y: trailY - 4,
      });
      
      requestAnimationFrame(animateTrail);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animateTrail();

    // Hide cursor when leaving window
    const handleMouseLeave = () => {
      gsap.to([cursor, trail], { opacity: 0, duration: 0.3 });
    };
    const handleMouseEnter = () => {
      gsap.to([cursor, trail], { opacity: 1, duration: 0.3 });
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  // Smooth scroll setup
  useEffect(() => {
    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    // Handle resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative bg-alert-dark min-h-screen overflow-x-hidden">
      {/* Custom cursor */}
      <div 
        ref={cursorRef}
        className="custom-cursor fixed pointer-events-none z-[9999] mix-blend-difference"
      />
      <div 
        ref={cursorTrailRef}
        className="custom-cursor-trail fixed pointer-events-none z-[9998]"
      />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main className="relative">
        <section id="hero">
          <Hero />
        </section>
        
        <section id="harvest">
          <DataHarvest />
        </section>
        
        <section id="grid">
          <SurveillanceGrid />
        </section>
        
        <section id="arsenal">
          <Arsenal />
        </section>
        
        <section id="lock">
          <EncryptionLock />
        </section>
        
        <section id="manifesto">
          <Manifesto />
        </section>
        
        <Footer />
      </main>

      {/* Global overlay effects */}
      <div className="fixed inset-0 pointer-events-none z-[90]">
        {/* Scanline effect */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,42,42,0.1) 2px, rgba(255,42,42,0.1) 4px)',
          }}
        />
        
        {/* Vignette */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 50%, rgba(5,5,5,0.4) 100%)',
          }}
        />
      </div>
    </div>
  );
}

export default App;
