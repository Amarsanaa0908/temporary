'use client';

import { useEffect, useState } from 'react';
import BaseLayout from '@/layouts/BaseLayout';
import Packages from '@/components/Packages';
import Features from '@/components/Features';

const Info = ({ title }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const cutTitle = (cutCount = 1) => {
    const firstStr = String(title).split(' ').slice(0, cutCount).join(' ');
    const lastStr = String(title).split(' ').slice(cutCount).join(' ');

    return { firstStr, lastStr };
  };

  return (
    isMounted && (
      <BaseLayout onFreePromo>
        <div className='mx-1 md:mx-4.5 lg:mx-24'>
          <div className='h-home_top grid place-content-center text-center'>
            <span className='flex justify-center flex-wrap lg:gap-2 text-3xl lg:text-4xl font-bold'>
              <p className='bg-[linear-gradient(180deg,#b947ff,#4a19d6,#33b3ca)] bg-clip-text text-transparent'>
                {cutTitle(2).firstStr}
              </p>

              {cutTitle(2).lastStr}
            </span>

            <p className='text-gray-500 mt-2'>
              Бизнесийн амжилтыг хурдасгах үйлчилгээг бид санал болгож байна.
            </p>
          </div>

          <Packages noShadow />
        </div>

        <div
          className='md:px-4.5 lg:px-24 my-12'
          style={{ width: 'calc(100vw - 4px)' }}
        >
          <Features
            noTitle
            noShadow
          />
        </div>
      </BaseLayout>
    )
  );
};

export default Info;
