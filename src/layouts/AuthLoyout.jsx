'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { createUUID } from '@/lib/helper';
import { Photo } from '@/ui';

const AuthLoyout = ({ children, title = '', banners, step, changeStep }) => {
  const router = useRouter();

  /* ======== Neg zurag bhad div-ee duurgej haragdahgui bga tul bichiw ======== */
  let BANNERS = banners && [...banners];

  if (banners?.length === 1) {
    BANNERS = [...banners, banners[0]];
  }
  /* ========================================================================== */

  const goBackHandler = () => {
    if (step === 1) {
      router.back();
    } else if (step > 1) {
      changeStep((prev) => prev - 1);
    }
  };

  return (
    <div className='h-screen grid lg:grid-cols-[4fr_2fr] xl:grid-cols-[6fr_2fr]'>
      <div className='hidden lg:grid place-content-center border-r'>
        {BANNERS?.length > 0 ? (
          <Swiper
            modules={BANNERS.length === 1 || [Autoplay]}
            autoplay={{ delay: 3000 }}
            speed={4000}
            allowTouchMove={false}
            slidesPerView={1}
            slidesPerGroup={1}
            loop
          >
            {BANNERS.map((item, idx) => (
              <SwiperSlide key={createUUID()}>
                <div className='relative w-full h-screen bg-white'>
                  <p className='text-white'>Banner {idx + 1}</p>
                  <Photo
                    className='absolute inset-0'
                    image={item}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <Photo
            className='h-12'
            image='/images/logo_black_name.svg'
            noIMG_URL
          />
        )}
      </div>

      <div className='relative flex flex-col justify-center bg-white px-4.5 md:px-48 lg:px-8'>
        <Link
          className='absolute top-8 lef-8'
          href='/'
        >
          <Photo
            className='w-32'
            image='/images/logo_black_name.svg'
            noIMG_URL
          />
        </Link>

        <h3 className='relative h-8 flex justify-center items-center text-center font-semibold mb-8'>
          {step > 0 && step < 4 && (
            <button
              className='normal_btn absolute left-0 grid place-content-center p-1'
              onClick={goBackHandler}
            >
              <FiArrowLeft color='var(--primary-color)' />
            </button>
          )}

          <span className='w-[280px]'>{title}</span>
        </h3>

        {children}
      </div>
    </div>
  );
};

export default AuthLoyout;
