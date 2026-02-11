'use client';

import Logo from './Logo';
import { useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { gsap } from 'gsap';

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoOverlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  const blocksRef = useRef<HTMLDivElement[]>([]);
  const isTransitioning = useRef(false);

  useEffect(() => {
    const createBlocks = () => {
      if (!overlayRef.current) return;
      overlayRef.current.innerHTML = '';
      blocksRef.current = [];
      for (let i = 0; i < 20; i++) {
        const block = document.createElement('div');
        block.className = 'block';
        overlayRef.current.appendChild(block);
        blocksRef.current.push(block);
      }
    };
    createBlocks();

    gsap.set(blocksRef.current, { scaleX: 0, transformOrigin: 'left' });

    const logo = logoRef.current;
    if (logo) {
      const path = logo.querySelector('path');
      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
          fill: 'transparent',
        });
      }
    }

    const revealPage = () => {
      gsap.set(blocksRef.current, { scaleX: 1, transformOrigin: 'right' });
      gsap.to(blocksRef.current, {
        scaleX: 0,
        duration: 0.4,
        stagger: 0.02,
        ease: 'power2.out',
        transformOrigin: 'right',
        onComplete: () => {
          isTransitioning.current = false;
        },
      });
    };
    revealPage();

    const coverPage = (url: string) => {
      const logo = logoRef.current;
      const path = logo?.querySelector('path');
      const tl = gsap.timeline({
        onComplete: () => {
          router.push(url);
        },
      });

      tl.to(blocksRef.current, {
        scaleX: 1,
        duration: 0.4,
        stagger: 0.02,
        ease: 'power2.out',
        transformOrigin: 'left',
      }).set(logoOverlayRef.current, { opacity: 1 }, '-=0.2');
      if (path) {
        tl.set(
          path,
          { strokeDashoffset: path.getTotalLength(), fill: 'transparent' },
          '-=0.25'
        )
          .to(
            path,
            { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' },
            '-=0.5'
          )
          .to(
            path,
            { fill: '#e3e4d8', duration: 1, ease: 'power2.inOut' },
            '-=0.5'
          );
      }
      tl.to(logoOverlayRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.inOut',
      });
    };

    const handleClick = (e: MouseEvent) => {
      const target = (e.currentTarget as HTMLAnchorElement | null)?.href;
      if (!target) return;
      e.preventDefault();
      const url = new URL(target).pathname;
      if (url !== pathname && !isTransitioning.current) {
        isTransitioning.current = true;
        coverPage(url);
      }
    };

    const links = document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]');
    links.forEach((link) => link.addEventListener('click', handleClick));
    return () =>
      links.forEach((link) => link.removeEventListener('click', handleClick));
  }, [pathname, router]);

  return (
    <>
      <div ref={overlayRef} className="transition-overlay"></div>
      <div ref={logoOverlayRef} className="logo-overlay">
        <div className="logo-container">
          <Logo ref={logoRef} />
        </div>
      </div>
      {children}
    </>
  );
};

export default PageTransition;
