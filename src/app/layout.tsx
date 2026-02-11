import './layout.css';
import type { Metadata } from 'next';
import { Forum, Lora } from 'next/font/google';
import Nav from '@/components/Nav';
import PageTransition from '@/components/PageTransition';
import { ReactLenis } from 'lenis/react';

const forum = Forum({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-forum',
  display: 'swap',
});

const lora = Lora({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Silhouette',
  description: 'Silhouette',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${forum.variable} ${lora.variable}`}>
      <body>
        <ReactLenis root>
          <PageTransition>
            <Nav />
            {children}
          </PageTransition>
        </ReactLenis>
      </body>
    </html>
  );
}
