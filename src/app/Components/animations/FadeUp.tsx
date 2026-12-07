
'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

function FadeUp({
  children,
  delay = 0,
  duration = 0.8,
  y = 30,
  className = '',
}: FadeUpProps) {

  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {

    gsap.fromTo(
      container.current,
      {
        opacity: 0,
        y: y,
      },
      {
        opacity: 1,
        y: 0,
        duration: duration,
        delay: delay,
        ease: 'power3.out',

        scrollTrigger: {
          trigger: container.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );

  }, { scope: container });

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}

export default FadeUp;
