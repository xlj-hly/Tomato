import Image from 'next/image';
import img1 from '@/assets/img/1.jpeg';
import './page.css';

export default function Dev() {
  return (
    <div className="container">
      <div className="dev-hero-content">
        <div
          style={{
            minHeight: '100svh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              // height: '100svh',
              width: '100vw',
            }}
          >
            <Image src={img1} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}
