'use client';

import Link from 'next/link';
import useDaysTimer from '@/lib/hook/daysTimer';
import { Photo } from '@/ui';

const WELCOME_DATE = process.env.NEXT_PUBLIC_WELCOME_DATE;
const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE;

const WelcomeFree = ({ title }) => {
  const TIME = useDaysTimer(WELCOME_DATE);

  return (
    <main className='min-h-screen flex items-end md:bg-[url("/images/welcome_promo_cover.svg")] bg-center bg-cover'>
      <header className='fixed top-0 left-0 right-0 flex justify-between items-center bg-opacity-5 backdrop-blur-2xl px-4.5 lg:px-12 py-4.5'>
        <Link
          className='w-fit'
          href='/'
        >
          <Photo
            className='h-12 xl:h-16'
            image='/images/logo_white_name.svg'
            noIMG_URL
          />
        </Link>

        <Link
          class='click_effect group rounded-full bg-[linear-gradient(90deg,#FF0000,#0073FF)] text-white p-[2px] hover:text-white'
          href='/welcome-free/info'
        >
          <p class='bg-black rounded-full text-sm font-medium uppercase px-3 xl:px-4 py-1 xl:py-2 group-hover:bg-transparent'>
            Одоо эхлэх
          </p>
        </Link>
      </header>

      <div className='font-second w-full text-white'>
        <div className='h-screen md:h-auto flex items-end bg-[url("/images/welcome_promo_cover.svg")] md:bg-none bg-center bg-cover'>
          <h1 className='w-[810px] xl:w-[1120px] bg-[linear-gradient(90deg,#999999,#FFFFFF)] bg-clip-text text-transparent text-5xl xl:text-[80px] leading-tight p-4.5 lg:px-12'>
            {title}
          </h1>
        </div>

        <div className='flex flex-col lg:flex-row gap-4.5 lg:gap-6 xl:gap-12 justify-between bg-[url("/images/welcome_promo_cover.svg")] md:bg-none bg-center bg-cover p-4.5 lg:px-12'>
          <div className='flex flex-col gap-1'>
            <p className='font-sans w-fit bg-[linear-gradient(90deg,#FFFFFF,#999999)] bg-clip-text text-transparent font-medium mx-auto md:mx-0'>
              Онцгой багцын дуусах хугацаа
            </p>

            <ul className='flex flex-col md:flex-row items-center lg:items-start gap-4.5 md:gap-6 xl:gap-8'>
              <li className='flex items-end gap-2 xl:gap-4.5'>
                <b className='text-[80px] lg:text-[40px] xl:text-[80px] text-light_grey leading-none'>
                  {TIME.days}
                </b>
                <p className='text-[#333333] leading-loose lg:leading-none xl:leading-loose font-medium'>
                  өдөр
                </p>
              </li>

              <li className='flex items-end gap-2 xl:gap-4.5'>
                <b className='text-[80px] lg:text-[40px] xl:text-[80px] text-light_grey leading-none'>
                  {TIME.hours}
                </b>
                <p className='text-[#333333] leading-loose lg:leading-none xl:leading-loose font-medium'>
                  цаг
                </p>
              </li>

              <li className='flex items-end gap-2 xl:gap-4.5'>
                <b className='w-28 lg:w-14 xl:w-28 text-end text-[80px] lg:text-[40px] xl:text-[80px] text-light_grey leading-none'>
                  {TIME.minutes}
                </b>
                <p className='text-[#333333] leading-loose lg:leading-none xl:leading-loose font-medium'>
                  минут
                </p>
              </li>

              <li className='flex items-end gap-2 xl:gap-4.5'>
                <b className='w-28 lg:w-14 xl:w-28 text-end text-[80px] lg:text-[40px] xl:text-[80px] text-light_grey leading-none'>
                  {TIME.seconds}
                </b>
                <p className='text-[#333333] leading-loose lg:leading-none xl:leading-loose font-medium'>
                  секунд
                </p>
              </li>
            </ul>
          </div>

          <div className='font-sans'>
            <p className='2xl:w-[600px] bg-[linear-gradient(90deg,#FFFFFF,#999999)] bg-clip-text text-transparent'>
              6 сарын турш манай үйлчилгээг ашиглан ажлаа илүү үр дүнтэй, хялбар
              болгох боломжийг эдлээрэй! Бид танд хамгийн шилдэг шийдлийг санал
              болгож байна.
            </p>

            <a
              className='block w-fit bg-[linear-gradient(90deg,#999999,#FFFFFF)] bg-clip-text text-transparent border-2 border-[#333333] rounded-full px-3 py-1 mt-2 ml-auto'
              href={`tel:${CONTACT_PHONE}`}
            >
              {CONTACT_PHONE}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
};

export default WelcomeFree;
