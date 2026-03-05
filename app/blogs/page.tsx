'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import Image from 'next/image';

const blogs = [
  {
    title: 'The Ultimate Guide to AWS Cost Optimization in 2025',
    excerpt: 'Learn how to significantly reduce your AWS bill without compromising on performance or reliability. We cover EC2 right-sizing, Spot Instances, and S3 lifecycle policies.',
    date: 'Oct 15, 2025',
    readTime: '8 min read',
    category: 'AWS',
    image: 'https://picsum.photos/seed/blog1/800/500'
  },
  {
    title: 'Why Terraform is Still the King of IaC',
    excerpt: 'Despite new contenders, Terraform remains the industry standard for Infrastructure as Code. Here is why you should master it for your DevOps career.',
    date: 'Sep 28, 2025',
    readTime: '6 min read',
    category: 'DevOps',
    image: 'https://picsum.photos/seed/blog2/800/500'
  },
  {
    title: 'Building a Serverless Application from Scratch',
    excerpt: 'A step-by-step tutorial on building a fully functional serverless application using AWS Lambda, API Gateway, and DynamoDB.',
    date: 'Aug 10, 2025',
    readTime: '12 min read',
    category: 'Serverless',
    image: 'https://picsum.photos/seed/blog3/800/500'
  },
  {
    title: 'Linux Server Security Best Practices',
    excerpt: 'Essential security measures every system administrator should implement to protect their Linux servers from common vulnerabilities and attacks.',
    date: 'Jul 22, 2025',
    readTime: '10 min read',
    category: 'Linux',
    image: 'https://picsum.photos/seed/blog4/800/500'
  }
];

export default function BlogsPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.blog-card', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-24" ref={containerRef}>
      <div className="mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-serif mb-4">Writings & Thoughts</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Deep dives into cloud architecture, DevOps practices, and my journey in tech.
        </p>
      </div>
      
      <div className="space-y-12">
        {blogs.map((blog, i) => (
          <article key={i} className="blog-card group grid md:grid-cols-[1fr_1.5fr] gap-8 items-center bg-white p-6 rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-200">
              <Image src={blog.image} alt={blog.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
                {blog.category}
              </div>
            </div>
            
            <div>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {blog.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {blog.readTime}</span>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-serif mb-4 group-hover:text-blue-600 transition-colors">
                {blog.title}
              </h2>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {blog.excerpt}
              </p>
              
              <button className="inline-flex items-center gap-2 text-sm font-medium hover:text-blue-600 transition-colors">
                Read Article <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
