'use client';

import { useEffect } from 'react';
import { Photo } from '@/ui';

const DownloadApp = () => {
  useEffect(() => {
    window.location.replace('https://onelink.to/5ttqsq');
  });

  return (
    <main className='h-screen grid place-content-center bg-white'>
      <Photo
        className='w-40'
        image='/images/logo_loader.gif'
        noIMG_URL
      />
    </main>
  );
};

export default DownloadApp;
