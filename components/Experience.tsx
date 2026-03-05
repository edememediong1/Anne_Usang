'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    role: 'Cloud Technical Project Manager',
    company: 'LeapTra',
    date: 'Aug 2024 - Present',
    location: 'Texas, United States',
    bullets: [
      'Led end-to-end cloud infrastructure design and deployment for EndorseList mobile application on AWS, coordinating cross-functional teams.',
      'Established automated CI/CD pipelines using GitHub Actions for both EndorseList mobile app and HanTarp website deployments.',
      'Architected and managed scalable AWS infrastructure utilizing EC2, RDS, S3, Route 53, and IAM, ensuring 99.9% application uptime.'
    ]
  },
  {
    role: 'Cloud Instructor',
    company: 'NeoCloud Technologies',
    date: 'Feb 2024 - Dec 2025',
    location: 'Abuja, Nigeria',
    bullets: [
      'Delivered comprehensive cloud computing training to 200+ students, covering foundational through Solutions Architect-level AWS concepts.',
      'Designed and deployed production-grade 3-tier AWS architectures incorporating EC2, ELB, ASG, and RDS for hands-on demonstrations.',
      'Introduced infrastructure-as-code principles through Terraform training, teaching students to provision and manage AWS resources.'
    ]
  },
  {
    role: 'Cloud Security Intern',
    company: 'The Cloudticians Inc.',
    date: 'June 2022 - Sept 2022',
    location: 'Maryland, United States',
    bullets: [
      'Monitored AWS environments with Security Hub and GuardDuty, analyzing alerts and supporting security incident handling.',
      'Conducted vulnerability assessments on cloud assets, preparing mitigation recommendations for identified risks.',
      'Deployed and configured AWS WAF to protect web applications from common threats like SQL Injection.'
    ]
  }
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the central line growing down
      gsap.from(lineRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
          end: 'bottom 80%',
          scrub: 1,
        },
        scaleY: 0,
        transformOrigin: 'top center',
        ease: 'none',
      });

      // Animate each experience item
      const items = gsap.utils.toArray('.experience-item');
      items.forEach((item: any, i) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        });
        
        // Animate the dot
        const dot = item.querySelector('.timeline-dot');
        gsap.from(dot, {
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          scale: 0,
          opacity: 0,
          duration: 0.5,
          delay: 0.2,
          ease: 'back.out(2)',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto" ref={containerRef}>
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-serif mb-4">
          Professional <span className="italic">Journey</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A roadmap of my experience architecting, securing, and optimizing cloud infrastructures.
        </p>
      </div>

      <div className="relative">
        {/* The vertical timeline line */}
        <div 
          ref={lineRef}
          className="absolute left-[28px] md:left-[30%] top-0 bottom-0 w-px bg-gradient-to-b from-gray-200 via-gray-400 to-gray-200"
        ></div>

        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item relative flex flex-col md:flex-row gap-8 md:gap-16">
              
              {/* Left side: Date & Location (Desktop) */}
              <div className="hidden md:block w-[30%] shrink-0 text-right pt-2 pr-8">
                <div className="text-xl font-serif font-medium text-[#141414] mb-2">{exp.date}</div>
                <div className="flex items-center justify-end gap-1 text-sm text-gray-500">
                  <MapPin className="w-4 h-4" />
                  {exp.location}
                </div>
              </div>

              {/* Timeline Dot */}
              <div className="absolute left-[28px] md:left-[30%] w-3 h-3 bg-[#141414] rounded-full -translate-x-[5.5px] mt-3 md:mt-4 timeline-dot shadow-[0_0_0_4px_rgba(20,20,20,0.1)] z-10"></div>

              {/* Right side: Content */}
              <div className="ml-16 md:ml-0 md:w-[70%] bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                {/* Mobile Date & Location */}
                <div className="md:hidden mb-4 pb-4 border-b border-gray-100">
                  <div className="text-lg font-serif font-medium text-[#141414] mb-1">{exp.date}</div>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <MapPin className="w-4 h-4" />
                    {exp.location}
                  </div>
                </div>

                <h3 className="text-2xl font-serif mb-1">{exp.role}</h3>
                <div className="flex items-center gap-2 text-blue-600 font-medium mb-6">
                  <Briefcase className="w-4 h-4" />
                  {exp.company}
                </div>

                <ul className="space-y-3">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="text-gray-600 text-sm leading-relaxed flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-300 shrink-0 mt-2"></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
