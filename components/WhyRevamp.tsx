'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, HelpCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    title: 'Outdated Infrastructure',
    desc: 'First Impressions Matter. A Modern, Scalable Architecture Builds Trust And Keeps Applications Running Smoothly.'
  },
  {
    title: 'Poor Deployment Experience',
    desc: 'If Developers Can\'t Deploy Easily, They\'ll Leave Quickly. A Revamp Can Simplify And Streamline Their Journey.'
  },
  {
    title: 'Low Efficiency Rates',
    desc: 'Not Hitting Your Goals? A Redesign Can Optimize Resource Usage, Costs, And Overall Flow To Turn Operations Into Successes.'
  },
  {
    title: 'Not Secure-Friendly',
    desc: 'If Your Infrastructure Doesn\'t Follow Best Practices, You\'re Losing A Huge Chunk Of Reliability.'
  },
  {
    title: 'Slow Load Times',
    desc: 'A Sluggish System Drives People Away. A Revamp Can Improve Speed And Performance.'
  },
  {
    title: 'Brand Evolution',
    desc: 'Your Business Has Grown—Your Infrastructure Should Reflect That. A Redesign Ensures Your Systems Match Your Current Scale.'
  }
];

export default function WhyRevamp() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reason-item', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 px-6 max-w-4xl mx-auto" ref={containerRef}>
      <h2 className="text-3xl md:text-5xl font-serif text-center mb-16 leading-tight">
        Get The Infrastructure You Want<br />
        <span className="italic">Without The Headache</span>
      </h2>
      
      <div className="mb-8">
        <h3 className="text-lg font-medium mb-8">Why Does Your Infrastructure Need A Revamp?</h3>
        <ul className="space-y-6">
          {reasons.map((reason, i) => (
            <li key={i} className="reason-item text-sm text-gray-700 flex gap-2">
              <span className="font-bold text-black shrink-0">• {reason.title}</span>
              <span className="text-gray-500">—</span>
              <span>{reason.desc}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="flex flex-wrap justify-center gap-4 mt-12">
        <button className="bg-[#141414] text-white px-8 py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-black transition-colors group">
          Let&apos;s Get Started <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
        <button className="bg-white border border-gray-200 px-8 py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
          How I Work <HelpCircle className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
