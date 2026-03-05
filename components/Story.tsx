'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.story-text', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
      });
      
      gsap.from('.story-image-1', {
        scrollTrigger: {
          trigger: '.story-images',
          start: 'top 60%',
        },
        rotate: -15,
        x: -50,
        opacity: 0,
        duration: 1.2,
        ease: 'back.out(1.5)',
      });
      
      gsap.from('.story-image-2', {
        scrollTrigger: {
          trigger: '.story-images',
          start: 'top 60%',
        },
        rotate: 15,
        x: 50,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: 'back.out(1.5)',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 px-6 max-w-4xl mx-auto text-center" ref={containerRef}>
      <h2 className="text-4xl md:text-5xl font-serif mb-16">My Story</h2>
      
      <p className="story-text text-xl md:text-2xl leading-relaxed text-gray-800 mb-16">
        I&apos;m Anne Usang, A Strategic And User-Focused Cloud Solutions Architect With Expertise In Building Secure, Scalable, And Cost-Optimized Cloud Solutions On AWS. I Leverage Cloud Technologies To Help Companies Meet Their Business Goals. Analytical, Results-Driven, And Highly Collaborative, I Excel At Architecting Robust Infrastructures That Drive Operational Efficiency.
      </p>
      
      <div className="story-images relative h-[400px] md:h-[500px] flex justify-center items-center mb-16">
        <div className="story-image-1 absolute z-10 w-64 md:w-80 aspect-[3/4] bg-white p-4 shadow-xl transform -rotate-6 -translate-x-12 md:-translate-x-24">
          <div className="relative w-full h-full bg-gray-200">
            <Image src="/baebos2.jpg" alt="Anne Usang" fill className="object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-gray-800 rounded-full shadow-md"></div>
        </div>
        
        <div className="story-image-2 absolute z-20 w-64 md:w-80 aspect-[3/4] bg-white p-4 shadow-xl transform rotate-6 translate-x-12 md:translate-x-24">
          <div className="relative w-full h-full bg-gray-200">
            <Image src="/baebos1.jpg" alt="Anne Usang" fill className="object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-gray-800 rounded-full shadow-md"></div>
        </div>
      </div>
      
      <div className="story-text space-y-8 text-lg text-gray-700 max-w-2xl mx-auto">
        <p>
          I&apos;m Always Evolving—Refining My Skills, Thoughts, And Approaches To Meet The Ever-Changing Challenges Of Our World. I Thrive In Proactive, Ambitious Teams That Value Ethical Product Development And Inclusive Cultures.
        </p>
        <p>
          In My Free Time, I Love Exploring New Technologies—Especially Diving Deep Into Infrastructure As Code And Automation Tools. Being On The Cutting Edge Of Cloud Tech Fills Me With Energy And Pure Joy!
        </p>
        
        <div className="pt-8">
          <a href="https://www.linkedin.com/in/anneusang/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#141414] text-white px-6 py-3 rounded-full font-medium hover:bg-black transition-colors">
            View My Resume <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
