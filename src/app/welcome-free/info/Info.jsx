'use client';

import { useEffect, useState } from 'react';
import useDaysTimer from '@/lib/hook/daysTimer';
import { Photo } from '@/ui';
import BaseLayout from '@/layouts/BaseLayout';
import StartWelcomeFree from '@/components/Modals/StartWelcomeFree';
import Packages from '@/components/Packages';
import Features from '@/components/Features';

const WELCOME_DATE = process.env.NEXT_PUBLIC_WELCOME_DATE;

const Info = ({ title }) => {
  const TIME = useDaysTimer(WELCOME_DATE);

  const [isMounted, setIsMounted] = useState(false);
  const [openModal, setOpenModal] = useState(false);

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
        <StartWelcomeFree
          open={openModal}
          setOpen={setOpenModal}
        />

        <div className='mx-1 md:mx-4.5 lg:mx-24'>
          <div className='h-home_top grid place-content-center text-center'>
            <span class='flex justify-center flex-wrap lg:gap-2 text-3xl lg:text-4xl font-bold'>
              <p class='bg-[linear-gradient(180deg,#b947ff,#4a19d6,#33b3ca)] bg-clip-text text-transparent'>
                {cutTitle(2).firstStr}
              </p>

              {cutTitle(2).lastStr}
            </span>

            <p className='text-gray-500 mt-2'>
              Бизнесийн амжилтыг хурдасгах үйлчилгээг бид санал болгож байна.
            </p>
          </div>

          <Packages noShadow />

          <div className='flex flex-col items-center gap-16 my-16'>
            <span className='lg:w-2/3 text-center'>
              <h3 class='w-fit bg-[linear-gradient(90deg,#555555,#000000,#555555)] bg-clip-text text-transparent text-4xl lg:text-5xl xl:text-7xl'>
                Шинэ хэрэглэгчдэд зориулсан онцгой багц
              </h3>
            </span>

            <ul className='grid grid-cols-2 md:grid-cols-4 gap-4.5 md:gap-12'>
              <li className='flex flex-col items-center'>
                <p className='text-gray-400 text-sm'>Захиалга</p>
                <Photo
                  className='my-auto'
                  image='/images/infinity.svg'
                  noIMG_URL
                />
              </li>

              <li className='flex flex-col items-center'>
                <p className='text-gray-400 text-sm'>Ажилтан</p>
                <b className='text-6xl font-second'>1</b>
              </li>

              <li className='flex flex-col items-center'>
                <p className='text-gray-400 text-sm'>Үнэ</p>
                <b className='flex text-6xl font-second'>
                  0<p className='text-base mt-auto'>₮</p>
                </b>
              </li>

              <li className='flex flex-col items-center'>
                <p className='text-gray-400 text-sm'>Үйлчилгээ</p>
                <b className='text-6xl font-second'>8</b>
              </li>
            </ul>
          </div>

          <ul className='w-fit flex flex-col md:flex-row items-center gap-6 bg-dark text-white rounded-3xl font-second px-8 py-4 mx-auto'>
            <li className='flex gap-1 items-end font-thin'>
              <p className='text-6xl leading-none'> {TIME.days}</p>
              <p className='text-sm leading-loose'>өдөр</p>
            </li>

            <li className='flex gap-1 items-end font-thin'>
              <p className='text-6xl leading-none text-end'>{TIME.hours}</p>
              <p className='text-sm leading-loose'>цаг</p>
            </li>

            <li className='flex gap-1 justify-center md:justify-start items-end font-thin'>
              <p className='w-[76px] text-6xl leading-none text-end'>
                {TIME.minutes}
              </p>
              <p className='text-sm leading-loose'>минут</p>
            </li>

            <li className='flex gap-1 justify-center md:justify-start items-end font-thin'>
              <p className='w-[76px] text-6xl leading-none text-end'>
                {TIME.seconds}
              </p>
              <p className='text-sm leading-loose'>секунд</p>
            </li>
          </ul>

          <div className='flex flex-col justify-center items-center gap-2 mt-12'>
            <button
              className='bg-[linear-gradient(90deg,#FF0000,#0073FF)] text-sm border-0 rounded-full px-10 hover:border-2'
              onClick={() => setOpenModal(true)}
            >
              Одоо эхлэх
            </button>

            <p className='text-gray-400 text-sm'>Одоо л цаг нь...</p>
          </div>
        </div>

        <div
          className='md:px-4.5 lg:px-24 my-16'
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
