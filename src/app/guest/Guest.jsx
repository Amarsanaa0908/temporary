'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import moment from 'moment';
import { RiFacebookCircleLine, RiInstagramLine } from 'react-icons/ri';
import { dateFormats } from '@/lib/constants';
import { createUUID, formatAmount, getIfEmpty } from '@/lib/helper';
import { useHorizontalScrolling } from '@/lib/hook/horizontalScrolling';
import { Photo } from '@/ui';
import {
  CallingPhoneIcon,
  ChevronArrow,
  LocationIcon,
  PersonIcon,
  StarOutline,
} from '@/utils/icons';
import { apiList, callGet } from '@/axios/api';
import { useGuestContext } from '@/context/GuestContext';
import BaseLayout from '@/layouts/BaseLayout';
import SavedLocation from '@/components/iMap/SavedLocation';

const Guest = () => {
  const router = useRouter();

  const {
    APP_TEXT,
    pageReload,
    info,
    serviceTypes,
    services,
    chosenSerType,
    getGotoURL,
    setPageReload,
    setChosenSerType,
    setChosenServices,
  } = useGuestContext();

  const { wrapperRef, canScrollLeft, canScrollRight, scrollHandler } =
    useHorizontalScrolling({ pageReload });

  const [dupeInfo, setDupeInfo] = useState({});

  useEffect(() => {
    setPageReload(false);
  }, []);

  useEffect(() => {
    // callGet(`${apiList.service}/list`).then((res) => {
    //   console.log(res);
    // });

    setDupeInfo({
      introduction: info?.introduction,
      phoneNumber1: info?.phoneNumber,
      phoneNumber2: info?.additionalPhone,
      fb: info?.fbLink,
      ig: info?.igLink,
      address1: info?.address,
      address2: info?.address2,
    });
  }, [info]);

  const orderOnClick = (service) => {
    service?.id && setChosenServices([service]);

    setPageReload(true);
    router.push(getGotoURL('services'));
  };

  return (
    <BaseLayout onGuest>
      {pageReload ? (
        <div className='h-screen grid place-content-center'>
          <span className='load_spinner w-8' />
        </div>
      ) : (
        <div className='flex flex-col lg:grid lg:grid-cols-[minmax(0,4fr)_2fr] gap-8 lg:px-4 lg:pt-8 pb-12'>
          <div className='col-span-2 flex flex-col-reverse lg:flex-col gap-4.5 lg:gap-8'>
            <div className='px-4 lg:px-0'>
              <h1>{getIfEmpty(info?.name, true)}</h1>

              <ul className='flex font-medium'>
                <li className='flex items-center gap-1'>
                  Үнэлгээ <StarOutline color='#F79009' /> 5.0
                </li>

                <li className='text-xl leading-none mx-4.5'>•</li>

                <li className='flex items-center gap-1'>
                  Туршлага <PersonIcon color='var(--primary-color)' />
                  {getIfEmpty(info?.name, true) &&
                    ` ${getIfEmpty(info?.operatingYears)} жил`}
                </li>
              </ul>

              <div className='flex lg:hidden flex-col gap-3 mt-3'>
                <p>{dupeInfo.introduction}</p>

                {((dupeInfo.introduction &&
                  dupeInfo.phoneNumber1 &&
                  dupeInfo.fb &&
                  dupeInfo.ig &&
                  dupeInfo.address1) ||
                  dupeInfo.phoneNumber2 ||
                  dupeInfo.address2) && (
                  <ul className='flex flex-col gap-2'>
                    <li className='flex items-center gap-2'>
                      <CallingPhoneIcon />
                      {dupeInfo.phoneNumber1}
                    </li>

                    {dupeInfo.phoneNumber2 && (
                      <li className='flex items-center gap-2'>
                        <CallingPhoneIcon />
                        {dupeInfo.phoneNumber2}
                      </li>
                    )}

                    <li className='flex items-center gap-2'>
                      <RiFacebookCircleLine
                        size={20}
                        color='var(--primary-color)'
                      />
                      {dupeInfo.fb}
                    </li>
                    <li className='flex items-center gap-2'>
                      <RiInstagramLine
                        size={20}
                        color='var(--primary-color)'
                      />
                      {dupeInfo.ig}
                    </li>
                    <li className='flex gap-2'>
                      <span className='mt-[4px]'>
                        <LocationIcon size={20} />
                      </span>
                      {dupeInfo.address1}
                    </li>

                    {dupeInfo?.address2 && (
                      <li className='flex gap-2'>
                        <span className='mt-[4px]'>
                          <LocationIcon size={20} />
                        </span>
                        {dupeInfo.address2}
                      </li>
                    )}
                  </ul>
                )}
              </div>
            </div>

            <Photo
              className='col-span-2 h-80 rounded-none lg:rounded-md'
              image={info?.cover}
            />
          </div>

          <ul className='flex flex-col gap-8 px-4 pb-12 lg:p-0'>
            <li className='flex flex-col gap-2'>
              <h2>Үйлчилгээнүүд</h2>

              <div className='w-[calc(100vw-42px)] sm:w-[calc(100vw-84px)] lg:w-full relative mb-1'>
                <div
                  ref={wrapperRef}
                  className='overflow-hidden flex gap-3 text-sm text-nowrap'
                >
                  {serviceTypes.map((type) => (
                    <button
                      key={type.id}
                      className={[
                        'normal_btn !shadow-none h-auto rounded-full py-1 m-1',
                        chosenSerType === type.id
                          ? '!bg-dark !text-white'
                          : 'bg-gray-200 text-dark',
                      ].join(' ')}
                      disabled={chosenSerType === type.id}
                      onClick={() => setChosenSerType(type.id)}
                    >
                      {type.name}
                    </button>
                  ))}
                </div>

                {canScrollLeft && (
                  <button
                    className='group first_btn absolute top-1/2 left-0 -translate-y-1/2 h-auto opacity-80 p-1'
                    onClick={() => scrollHandler('left')}
                  >
                    <ChevronArrow
                      rotate='left'
                      styles='stroke-white group-hover:stroke-primary'
                    />
                  </button>
                )}

                {canScrollRight && (
                  <button
                    className='group first_btn absolute top-1/2 right-0 -translate-y-1/2 h-auto opacity-80 p-1'
                    onClick={() => scrollHandler('right')}
                  >
                    <ChevronArrow styles='stroke-white group-hover:stroke-primary' />
                  </button>
                )}
              </div>

              <ul className='flex flex-col gap-4.5'>
                {services.map((service) => (
                  <li
                    key={service.id}
                    className='flex justify-between items-center border rounded-2xl px-6 py-4'
                  >
                    <span>
                      <b className='font-medium'>{service.name}</b>
                      <p className='text-gray-500 text-sm'>
                        {service.time} мин
                      </p>
                      <b className='block font-medium mt-2'>
                        {formatAmount(service.price).formatted}
                      </b>
                    </span>

                    <button
                      className='normal_btn text-dark rounded-full'
                      onClick={() => orderOnClick(service)}
                    >
                      Захиалах
                    </button>
                  </li>
                ))}
              </ul>
            </li>

            <li className='flex flex-col gap-2'>
              <h2>Ажилтнууд</h2>

              <ul className='flex justify-center sm:justify-start flex-wrap gap-16'>
                {[...new Array(7)].map((_, idx) => (
                  <li key={idx}>
                    <figure className='relative w-24 h-24'>
                      <Photo
                        className='rounded'
                        image='/logos/logo_17.jpg'
                        noIMG_URL
                      />

                      <figcaption className='absolute -bottom-4 right-1/2 translate-x-1/2 flex items-center bg-white text-sm border rounded-full px-1'>
                        <b>5.0</b>

                        <StarOutline
                          color='#F79009'
                          size={16}
                        />
                      </figcaption>
                    </figure>

                    <div className='text-center mt-4'>
                      <b>Сараа</b>
                      <p className='text-sm text-gray-500'>Nail Artist</p>
                    </div>
                  </li>
                ))}
              </ul>
            </li>

            <li className='flex flex-col gap-2'>
              <h2>Цагийн хуваарь</h2>

              <ul className='lg:w-96'>
                {[...new Array(7)].map((_, idx) => (
                  <li
                    key={idx}
                    className='flex justify-between'
                  >
                    <p>Даваа</p>
                    <b className='font-medium'>08:00 ~ 21:00</b>
                  </li>
                ))}
              </ul>
            </li>

            <li className='flex flex-col gap-2'>
              <h2>Байршил</h2>

              <p>{getIfEmpty(dupeInfo?.address1, true)}</p>

              {info?.latitude && info?.longitude && (
                <SavedLocation
                  initialLat={info.latitude}
                  initialLng={info.longitude}
                  heightCSS='h-80 lg:h-[400px]'
                />
              )}
            </li>

            <button
              className='lg:hidden first_btn w-full'
              onClick={orderOnClick}
            >
              Захиалах
            </button>

            <li className='flex flex-col gap-2'>
              <h2>Сэтгэгдэл</h2>

              <ul className='grid md:grid-cols-2 gap-x-4.5 gap-y-12'>
                {[...new Array(5)].map((_, idx) => (
                  <li key={idx}>
                    <div className='flex flex-col gap-1 mb-2'>
                      <div className='flex items-center gap-2'>
                        {/* <Photo
                        className='w-16 h-16 rounded'
                        image='/logos/logo_17.jpg'
                        noIMG_URL
                      /> */}

                        <div className='w-16 h-16 grid place-content-center bg-gray-300 font-semibold rounded-full'>
                          Г
                        </div>

                        <span>
                          <b className='leading-none'>Гэрэлээ</b>
                          <p className='text-gray-500 text-sm'>
                            {moment().format(dateFormats.WITH_TIME)}
                          </p>
                        </span>
                      </div>

                      <div className='flex'>
                        {[...new Array(4)].map((_) => (
                          <StarOutline
                            key={createUUID()}
                            color='#F79009'
                          />
                        ))}
                      </div>
                    </div>

                    <p>
                      Lorem ipsum dolor sit amet consectetur. Fermentum mattis
                      quam sagittis nulla. Facilisis donec imperdiet duis nibh
                      porttitor in donec adipiscing scelerisque
                    </p>
                  </li>
                ))}
              </ul>
            </li>
          </ul>

          <div className='sticky top-20 h-fit hidden lg:flex flex-col gap-6'>
            <div className='flex flex-col bg-white border shadow-md rounded-2xl'>
              <div className='flex flex-col gap-4.5 border-b px-6 py-4'>
                <div className='flex items-center gap-4.5'>
                  <Photo
                    className='min-w-20 min-h-20 w-20 h-20 rounded'
                    image={info?.profile}
                    rounded
                  />

                  <h2 className='leading-none'>
                    {getIfEmpty(info?.name, true)}
                  </h2>
                </div>

                <p>{dupeInfo.introduction}</p>

                <div className='flex items-center gap-1'>
                  <h2 className='mr-1'>4.9</h2>

                  {[...new Array(4)].map((_) => (
                    <StarOutline
                      key={createUUID()}
                      color='#F79009'
                      size={32}
                    />
                  ))}
                </div>

                <button
                  className='first_btn w-full'
                  onClick={orderOnClick}
                >
                  Захиалах
                </button>
              </div>

              {((dupeInfo.introduction &&
                dupeInfo.phoneNumber1 &&
                dupeInfo.fb &&
                dupeInfo.ig &&
                dupeInfo.address1) ||
                dupeInfo.phoneNumber2 ||
                dupeInfo.address2) && (
                <ul className='flex flex-col gap-2 px-6 py-4'>
                  <li className='flex items-center gap-2'>
                    <CallingPhoneIcon />
                    {dupeInfo.phoneNumber1}
                  </li>

                  {dupeInfo.phoneNumber2 && (
                    <li className='flex items-center gap-2'>
                      <CallingPhoneIcon />
                      {dupeInfo.phoneNumber2}
                    </li>
                  )}

                  <li className='flex items-center gap-2'>
                    <RiFacebookCircleLine
                      size={20}
                      color='var(--primary-color)'
                    />
                    {dupeInfo.fb}
                  </li>
                  <li className='flex items-center gap-2'>
                    <RiInstagramLine
                      size={20}
                      color='var(--primary-color)'
                    />
                    {dupeInfo.ig}
                  </li>
                  <li className='flex gap-2'>
                    <span className='mt-[4px]'>
                      <LocationIcon size={20} />
                    </span>
                    {dupeInfo.address1}
                  </li>

                  {dupeInfo?.address2 && (
                    <li className='flex gap-2'>
                      <span className='mt-[4px]'>
                        <LocationIcon size={20} />
                      </span>
                      {dupeInfo.address2}
                    </li>
                  )}
                </ul>
              )}
            </div>

            {/* <div className='flex justify-center items-center gap-2 xl:gap-4.5 bg-white text-center border shadow-md rounded-2xl p-4'>
            <Photo
              className='min-w-[92px] h-[92px]'
              image='/images/app_qr_code.png'
              noIMG_URL
            />

            <b className='font-medium'>{APP_TEXT}</b>
          </div> */}

            <div className='flex flex-col items-center'>
              <Photo
                className='w-[92px] h-[92px]'
                image='/images/app_qr_code.png'
                noIMG_URL
              />

              <b className='w-48 font-medium text-center'>{APP_TEXT}</b>
            </div>
          </div>
        </div>
      )}

      <div className='fixed bottom-0 right-0 left-0 lg:hidden flex flex-col items-center gap-1 bg-white text-center shadow-top_md rounded-t-2xl p-3 pb-2'>
        <div className='flex gap-3'>
          <a
            href='https://play.google.com/store/apps/details?id=mn.timex.timex'
            target='_blank'
            rel='noopener noreferrer'
          >
            <Photo
              className='w-[100px]'
              image='/images/store_google.svg'
              noIMG_URL
            />
          </a>

          <a
            href='https://apps.apple.com/mn/app/timex-mn/id6470434425'
            target='_blank'
            rel='noopener noreferrer'
          >
            <Photo
              className='w-[100px]'
              image='/images/store_apple.svg'
              noIMG_URL
            />
          </a>
        </div>

        <b className='text-sm font-medium'>{APP_TEXT}</b>
      </div>
    </BaseLayout>
  );
};

export default Guest;
