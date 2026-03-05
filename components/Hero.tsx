'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Headphones } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
      });
      gsap.from('.hero-image', {
        scale: 0.9,
        opacity: 0,
        duration: 1.2,
        delay: 0.5,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="max-w-7xl mx-auto px-6 pt-12 pb-24 grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-8">
        <div className="hero-text inline-flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Available for Freelance
        </div>
        
        <h1 className="hero-text text-5xl md:text-7xl font-serif leading-tight tracking-tight">
          Designing Cloud<br />
          Solutions That<br />
          Maximize Efficiency.
        </h1>
        
        <p className="hero-text text-gray-600 max-w-lg leading-relaxed">
          Hi, I&apos;m Anne Usang—A Cloud Solutions Architect Specializing In AWS, CI/CD, and Linux. I Create Secure, Scalable, and Cost-Optimized Infrastructures. Currently Based in Abuja, Nigeria.
        </p>
        
        <div className="hero-text flex flex-wrap gap-4">
          <a href="mailto:anneusang@proton.me" className="inline-flex items-center gap-2 bg-[#141414] text-white px-6 py-3 rounded-full font-medium hover:bg-black transition-colors">
            Book a Call <Headphones className="w-4 h-4" />
          </a>
          <a href="#services" className="inline-flex items-center gap-2 bg-white border border-gray-200 px-6 py-3 rounded-full font-medium hover:bg-gray-50 transition-colors">
            View Services
          </a>
        </div>
      </div>
      
      <div className="hero-image relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-gray-200">
        <Image 
          src="/baebos3.jpg" 
          alt="Anne Usang" 
          fill 
          className="object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );
}
