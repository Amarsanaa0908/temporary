'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Photo } from '@/ui';

const DanComponent = () => {
  const searchParams = useSearchParams();

  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const code = searchParams.get('code');

    if (code) {
      setSuccess(true);
    }
  }, [searchParams]);

  return success ? (
    <main className='h-screen flex flex-col justify-center items-center gap-4'>
      <Photo
        className='w-12 h-12'
        image='/images/logo.svg'
        noIMG_URL
      />
      <b className='text-center text-dark text-lg'>Амжилттай</b>
    </main>
  ) : (
    <main className='h-screen grid place-content-center bg-white'>
      <Photo
        className='w-40'
        image='/images/logo_loader.gif'
        noIMG_URL
      />
    </main>
  );
};

const Dan = () => {
  return (
    <Suspense>
      <DanComponent />
    </Suspense>
  );
};

export default Dan;
