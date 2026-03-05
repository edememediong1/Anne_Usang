'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Monitor, Server, Shield, Code } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { id: 'cloud', label: 'Cloud Architecture', icon: Server },
  { id: 'cicd', label: 'CI/CD Pipelines', icon: Code },
  { id: 'security', label: 'Security & Monitoring', icon: Shield },
  { id: 'linux', label: 'Linux Administration', icon: Monitor },
];

const pricing: Record<string, { title: string, desc: string, price: string, terms: string, features: string[] }> = {
  cloud: {
    title: 'Cloud Architecture Design Or Revamp',
    desc: 'A comprehensive design or redesign tailored to elevate your infrastructure, increase scalability, and align seamlessly with your business objectives.',
    price: '457$',
    terms: '50% upfront, 50% on completion',
    features: [
      'Full Architecture Design',
      'Scalability Guideline',
      '1-2 Week Turnaround',
      'AWS Best Practices',
      'Communicate Via Slack',
      'Satisfaction Guaranteed'
    ]
  },
  cicd: {
    title: 'CI/CD Pipeline Setup Or Revamp',
    desc: 'Automated deployment pipelines crafted to improve release cycles, drive more efficiency, and reflect your team\'s workflow.',
    price: '3597$',
    terms: '50% upfront, 50% on completion',
    features: [
      'Full Pipeline Automation',
      'Testing Integration',
      '4-7 Week Turnaround',
      'GitHub Actions / GitLab CI',
      'Communicate Via Slack',
      'Satisfaction Guaranteed'
    ]
  },
  security: {
    title: 'Security Audit Or Implementation',
    desc: 'Deep dive into your cloud environment to identify vulnerabilities and implement robust security measures like WAF, GuardDuty, and IAM policies.',
    price: '1250$',
    terms: '50% upfront, 50% on completion',
    features: [
      'Vulnerability Assessment',
      'IAM Role Optimization',
      '2-3 Week Turnaround',
      'AWS WAF Configuration',
      'Communicate Via Slack',
      'Satisfaction Guaranteed'
    ]
  },
  linux: {
    title: 'Linux Server Setup Or Maintenance',
    desc: 'Professional configuration, optimization, and ongoing maintenance of your Linux servers to ensure maximum uptime and performance.',
    price: '850$',
    terms: 'Monthly Retainer Available',
    features: [
      'Server Hardening',
      'Performance Tuning',
      '1-2 Week Setup',
      'Automated Backups',
      'Communicate Via Slack',
      'Satisfaction Guaranteed'
    ]
  }
};

export default function Services() {
  const [activeTab, setActiveTab] = useState('cloud');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentService = pricing[activeTab];
  const nextServiceKey = Object.keys(pricing)[(Object.keys(pricing).indexOf(activeTab) + 1) % Object.keys(pricing).length];
  const nextService = pricing[nextServiceKey];

  return (
    <section id="services" className="py-24 px-6 max-w-6xl mx-auto" ref={containerRef}>
      <h2 className="text-4xl md:text-5xl font-serif text-center mb-16">
        What Can I <span className="italic">Serve You!</span>
      </h2>
      
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => setActiveTab(service.id)}
            className={`px-6 py-3 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
              activeTab === service.id 
                ? 'bg-[#141414] text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {service.label}
            {activeTab === service.id && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>}
          </button>
        ))}
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 relative">
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gray-200 hidden md:block"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-px bg-gray-400 hidden md:block"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-px bg-gray-400 hidden md:block"></div>
        
        {/* Left Card */}
        <div className="service-card bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100">
          <Monitor className="w-8 h-8 mb-6 text-gray-700" />
          <h3 className="text-2xl font-serif mb-4">
            {currentService.title.split(' ').map((word, i) => 
              word === 'Design' || word === 'Revamp' || word === 'Implementation' || word === 'Maintenance' ? <span key={i} className="italic font-light"> {word} </span> : word + ' '
            )}
          </h3>
          <p className="text-gray-600 text-sm mb-8 leading-relaxed">
            {currentService.desc}
          </p>
          <div className="mb-8">
            <div className="text-5xl font-serif font-medium tracking-tight">{currentService.price}</div>
            <div className="text-xs text-gray-500 mt-2">{currentService.terms}</div>
          </div>
          <button className="w-full bg-[#141414] text-white py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-black transition-colors mb-8 group">
            Let&apos;s Get Started <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
          <ul className="space-y-4 text-sm text-gray-700">
            {currentService.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-3 border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                {feature}
              </li>
            ))}
          </ul>
        </div>
        
        {/* Right Card */}
        <div className="service-card bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100">
          <Monitor className="w-8 h-8 mb-6 text-gray-700" />
          <h3 className="text-2xl font-serif mb-4">
            {nextService.title.split(' ').map((word, i) => 
              word === 'Setup' || word === 'Revamp' || word === 'Implementation' || word === 'Maintenance' ? <span key={i} className="italic font-light"> {word} </span> : word + ' '
            )}
          </h3>
          <p className="text-gray-600 text-sm mb-8 leading-relaxed">
            {nextService.desc}
          </p>
          <div className="mb-8">
            <div className="text-5xl font-serif font-medium tracking-tight">{nextService.price}</div>
            <div className="text-xs text-gray-500 mt-2">{nextService.terms}</div>
          </div>
          <button className="w-full bg-[#141414] text-white py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-black transition-colors mb-8 group">
            Let&apos;s Get Started <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
          <ul className="space-y-4 text-sm text-gray-700">
            {nextService.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-3 border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
