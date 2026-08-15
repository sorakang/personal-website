'use client';
import Image from 'next/image';
import React, { useEffect } from 'react';
import { useTitle } from '../../packages/components/TitleContext.jsx';
import localFont from 'next/font/local';

const coralPixels = localFont({
  src: '../fonts/CoralPixels-Regular.ttf',
  display: 'swap',
});

export default function Home() {
  const { setTitle } = useTitle();
  useEffect(() => {
    setTitle('');
  }, [setTitle]);

  return (
    <div className="grid-container">
      <div className="title-container">
        <p className={`${coralPixels.className} title`}>SORA KANG</p>
        <div className="title-box">
          <div className="title-box-border" />
        </div>
      </div>
      <div className="main-container">
        <div className="main-background">
          {/* <Rive /> */}
          <Image
            src="/flower1.png"
            alt=""
            width={736}
            height={736}
            className="main-background-image"
            priority
          />
        </div>
      </div>
    </div>
  );
}
