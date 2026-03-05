'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const logos = [
  'AWS', 'Terraform', 'Docker', 'GitHub Actions', 'Linux', 'Ansible', 'DynamoDB', 'Lambda'
];

export default function Logos() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.marquee-content', {
        xPercent: -50,
        ease: 'none',
        duration: 20,
        repeat: -1,
      });
    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="border-y border-gray-200 py-8 overflow-hidden bg-white" ref={marqueeRef}>
      <div className="marquee-content flex whitespace-nowrap gap-16 items-center w-max">
        {[...logos, ...logos, ...logos].map((logo, i) => (
          <div key={i} className="text-xl font-serif font-medium text-gray-400 uppercase tracking-widest">
            {logo}
          </div>
        ))}
      </div>
    </div>
  );
}
