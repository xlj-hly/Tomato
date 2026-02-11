import { ReactLenis } from 'lenis/react';
import Image from 'next/image';
import img1 from '@/assets/img/1.jpeg';
import img2 from '@/assets/img/2.jpeg';
import img3 from '@/assets/img/3.jpeg';
import img4 from '@/assets/img/4.jpeg';

export default function Archive() {
  return (
    <>
      <ReactLenis root />
      <div className="container">
        <div className="archive">
          <Image src={img1} alt="" />
          <Image src={img2} alt="" />
          <Image src={img3} alt="" />
          <Image src={img4} alt="" />
        </div>
      </div>
    </>
  );
}
