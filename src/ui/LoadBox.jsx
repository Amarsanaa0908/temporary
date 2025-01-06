'use client';

import LoadingBar from 'react-top-loading-bar';
import { useMainContext } from '@/context/MainContext';

const LoadBox = () => {
  const { reload } = useMainContext();

  if (reload) {
    return (
      <main className='fixed z-load_box w-full h-full grid place-content-center bg-white'>
        <LoadingBar
          className='rounded-[0_8px_8px_0]'
          color='var(--primary-color)'
          height={4}
          progress={reload ? 60 : 100}
        />

        <img
          src='/images/logo_loader.gif'
          style={{ width: 152 }}
        />
      </main>
    );
  }
};

export default LoadBox;
