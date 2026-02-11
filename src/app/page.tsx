'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import img1 from '@/assets/img/1.jpeg';
import Lorem from '@/components/Lorem';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './page.css';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const img = imageRef.current;
    if (!wrapper || !img) return;

    gsap.to(img, {
      width: '35vw',
      height: '85vh',
      left: '2vw',
      xPercent: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: wrapper,
        start: 'top top',
        end: '+=250vh',
        scrub: 1.5,
      },
    });

    // gsap.to('.hero-title', {
    //   yPercent: -160,
    //   ease: 'none',
    //   scrollTrigger: {
    //     trigger: wrapper,
    //     start: 'top top-=120vh',
    //     end: '+=300vh',
    //     scrub: 1.5,
    //   },
    // });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <>
      <section>
        <div className="experience-wrapper" ref={wrapperRef}>
          <div className="sticky-viewport">
            <div className="animating-image" ref={imageRef}>
              <Image src={img1} alt="" className="img-cover" />
            </div>
          </div>

          <div className="scroll-content">
            <h1 className="hero-title">tomato</h1>
            <aside className="right-content">
              <h2>右侧标题</h2>
              <p>图片滚动到左侧后，这里作为正文区域，可放简介、链接等。</p>
            </aside>
          </div>
        </div>
      </section>
      <section>
        <Lorem />
      </section>
    </>
  );
}
