'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    year: '2025',
    category: 'Serverless Application, AWS',
    title: 'CloudCareer Analysis Website',
    description: 'Built this as a serverless application using AWS Lambda, API Gateway, DynamoDB, S3, and SES to match users with cloud career paths based on their skills.',
    stats: [
      { label: 'Increase in matching efficiency', value: '60%' },
      { label: 'Reduction in manual processing', value: '50%' },
    ],
    skills: 'AWS Lambda, API Gateway, DynamoDB, S3, SES',
    color: 'bg-[#E8F5E9]',
    image: 'https://picsum.photos/seed/project1/800/600',
  },
  {
    year: '2024',
    category: 'Machine Learning, AWS',
    title: 'AI Spam Email Detection App',
    description: 'Deployed a machine learning-based spam detection system on AWS EC2 and VPC, leveraging S3, CloudWatch, and SNS for monitoring and alerts.',
    stats: [
      { label: 'Spam detection accuracy', value: '95%' },
      { label: 'Reduction in false positives', value: '40%' },
    ],
    skills: 'AWS EC2, VPC, S3, CloudWatch, SNS, Machine Learning',
    color: 'bg-[#FFF3E0]',
    image: 'https://picsum.photos/seed/project2/800/600',
  },
  {
    year: '2024',
    category: 'CI/CD, DevOps',
    title: 'EndorseList Mobile App Infrastructure',
    description: 'Led end-to-end cloud infrastructure design and deployment for EndorseList mobile application on AWS, coordinating cross-functional teams.',
    stats: [
      { label: 'Application uptime', value: '99.9%' },
      { label: 'Reduction in deployment time', value: '70%' },
    ],
    skills: 'AWS, GitHub Actions, CI/CD, Terraform',
    color: 'bg-[#FCE4EC]',
    image: 'https://picsum.photos/seed/project3/800/600',
  }
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.project-card');
      
      cards.forEach((card: any, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
          y: 100,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto" ref={containerRef}>
      <h2 className="text-4xl md:text-5xl font-serif text-center mb-16">
        Some <span className="italic">Of My Featured Projects</span>
      </h2>
      
      <div className="space-y-8 relative">
        {projects.map((project, index) => (
          <div 
            key={index} 
            className={`project-card ${project.color} rounded-[2rem] p-8 md:p-12 sticky top-24 shadow-sm border border-black/5`}
            style={{ zIndex: index + 1, top: `calc(6rem + ${index * 2}rem)` }}
          >
            <div className="flex justify-between items-center text-sm font-medium mb-8">
              <span>{project.year}</span>
              <span>{project.category}</span>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <h3 className="text-3xl font-serif mb-4 flex items-center justify-between group cursor-pointer">
                  {project.title}
                  <ArrowRight className="w-6 h-6 transform group-hover:translate-x-2 transition-transform" />
                </h3>
                <p className="text-gray-700 mb-8 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="grid grid-cols-2 gap-8 mb-8">
                  {project.stats.map((stat, i) => (
                    <div key={i}>
                      <div className="text-3xl font-serif mb-2">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>
                
                <div className="text-sm text-gray-500">
                  Skills - {project.skills}
                </div>
              </div>
              
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
