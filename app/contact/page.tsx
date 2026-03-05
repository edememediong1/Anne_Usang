'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Mail, MapPin, Phone, Linkedin, Send } from 'lucide-react';

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-element', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-24" ref={containerRef}>
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <h1 className="contact-element text-5xl md:text-7xl font-serif mb-6">Let&apos;s Talk</h1>
          <p className="contact-element text-xl text-gray-600 mb-12 max-w-md leading-relaxed">
            Whether you have a project in mind, need a cloud architecture consultation, or just want to say hi, I&apos;m always open to discussing new opportunities.
          </p>
          
          <div className="space-y-8">
            <div className="contact-element flex items-start gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-gray-700" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Email</h3>
                <a href="mailto:anneusang@proton.me" className="text-xl font-serif hover:text-blue-600 transition-colors">anneusang@proton.me</a>
              </div>
            </div>
            
            <div className="contact-element flex items-start gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-gray-700" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Phone</h3>
                <a href="tel:+2348160510205" className="text-xl font-serif hover:text-blue-600 transition-colors">(+234) 8160510205</a>
              </div>
            </div>
            
            <div className="contact-element flex items-start gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-gray-700" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Location</h3>
                <p className="text-xl font-serif">Abuja, Nigeria</p>
              </div>
            </div>
            
            <div className="contact-element flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center shrink-0">
                <Linkedin className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">LinkedIn</h3>
                <a href="https://www.linkedin.com/in/anneusang/" target="_blank" rel="noopener noreferrer" className="text-xl font-serif hover:text-blue-600 transition-colors">linkedin.com/in/anneusang</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="contact-element bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gray-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <h2 className="text-3xl font-serif mb-8 relative z-10">Send a Message</h2>
          
          <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-700">Your Name</label>
                <input type="text" id="name" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-400 transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">Your Email</label>
                <input type="email" id="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-400 transition-all" placeholder="john@example.com" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</label>
              <input type="text" id="subject" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-400 transition-all" placeholder="Project Inquiry" />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
              <textarea id="message" rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-400 transition-all resize-none" placeholder="Tell me about your project..."></textarea>
            </div>
            
            <button type="submit" className="w-full bg-[#141414] text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-black transition-colors group">
              Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
