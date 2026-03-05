'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Play, Youtube as YoutubeIcon } from 'lucide-react';
import Image from 'next/image';

const videos = [
  {
    title: 'AWS Certified Solutions Architect Associate 2025 - Full Course',
    views: '1.2M views',
    date: '2 months ago',
    duration: '10:24:15',
    image: 'https://picsum.photos/seed/yt1/600/400'
  },
  {
    title: 'Terraform Tutorial for Beginners + Labs',
    views: '850K views',
    date: '5 months ago',
    duration: '2:15:30',
    image: 'https://picsum.photos/seed/yt2/600/400'
  },
  {
    title: 'CI/CD Pipeline with GitHub Actions & AWS',
    views: '420K views',
    date: '8 months ago',
    duration: '1:45:00',
    image: 'https://picsum.photos/seed/yt3/600/400'
  },
  {
    title: 'Linux Server Administration Crash Course',
    views: '2.1M views',
    date: '1 year ago',
    duration: '3:30:00',
    image: 'https://picsum.photos/seed/yt4/600/400'
  },
  {
    title: 'Deploying Serverless Apps on AWS',
    views: '310K views',
    date: '3 months ago',
    duration: '1:10:45',
    image: 'https://picsum.photos/seed/yt5/600/400'
  },
  {
    title: 'Docker & Kubernetes for Beginners',
    views: '1.5M views',
    date: '11 months ago',
    duration: '4:00:00',
    image: 'https://picsum.photos/seed/yt6/600/400'
  }
];

export default function YoutubePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.video-card', {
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
      <div className="flex items-center gap-4 mb-16">
        <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white">
          <YoutubeIcon className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-serif">YouTube Channel</h1>
          <p className="text-gray-600 mt-2">Learn Cloud Computing, DevOps, and Linux with me.</p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map((video, i) => (
          <div key={i} className="video-card group cursor-pointer">
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 bg-gray-200">
              <Image src={video.image} alt={video.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300">
                  <Play className="w-5 h-5 text-red-600 ml-1" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded font-medium">
                {video.duration}
              </div>
            </div>
            <h3 className="font-medium text-lg leading-tight mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
              {video.title}
            </h3>
            <div className="text-sm text-gray-500 flex items-center gap-2">
              <span>{video.views}</span>
              <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
              <span>{video.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
