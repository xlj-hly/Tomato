import './globals.css';
import type { Metadata } from 'next';
import { Forum, Lora } from 'next/font/google';
import Nav from '@/components/Nav';
import PageTransition from '@/components/PageTransition';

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
        <PageTransition>
          <Nav />
          {children}
        </PageTransition>
      </body>
    </html>
  );
}
