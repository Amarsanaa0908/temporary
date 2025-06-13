'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import moment from 'moment';
import { RiFacebookCircleLine, RiInstagramLine } from 'react-icons/ri';
import { dateFormats } from '@/lib/constants';
import { createUUID, formatAmount } from '@/lib/helper';
import { Photo } from '@/ui';
import {
  CallingPhoneIcon,
  LocationIcon,
  PersonIcon,
  StarOutline,
} from '@/utils/icons';
import BaseLayout from '@/layouts/BaseLayout';
import SavedLocation from '@/components/iMap/SavedLocation';

const Booking = () => {
  const searchParams = useSearchParams();
  const orgID = searchParams.get('org');

  const nextURL = `/booking/services?org=${orgID}`;

  return (
    <BaseLayout onBooking>
      <div className='grid grid-cols-[4fr_2fr] gap-8 px-4 md:px-10 pt-8 pb-12'>
        <div className='col-span-2'>
          <div>
            <h1>Milyy Beauty Lounge</h1>

            <ul className='flex font-medium'>
              <li className='flex items-center gap-1'>
                Үнэлгээ <StarOutline color='#F79009' /> 5.0
              </li>

              <li className='text-xl leading-none mx-4.5'>•</li>

              <li className='flex items-center gap-1'>
                Туршлага <PersonIcon color='var(--primary-color)' /> 10 жил
              </li>
            </ul>
          </div>
        </div>

        <Photo
          className='col-span-2 h-64'
          image='https://images.pexels.com/photos/709552/pexels-photo-709552.jpeg'
          noIMG_URL
        />

        <ul className='flex flex-col gap-8'>
          <li className='flex flex-col gap-2'>
            <h2>Үйлчилгээнүүд</h2>

            <ul className='flex gap-4.5 text-sm mb-1'>
              <li className='bg-dark text-white rounded-full px-2 py-1'>
                Үс арчилгаа
              </li>
              <li className='bg-gray-200 rounded-full px-2 py-1'>Гоо сайхан</li>
              <li className='bg-gray-200 rounded-full px-2 py-1'>Маникьюр</li>
            </ul>

            <ul className='flex flex-col gap-4.5'>
              {[...new Array(5)].map((_, idx) => (
                <li
                  key={idx}
                  className='flex justify-between items-center border rounded-2xl px-6 py-4'
                >
                  <span>
                    <b className='font-medium'>Үс будалт</b>
                    <p className='text-gray-500 text-sm'>1 цаг</p>
                    <b className='block font-medium mt-2'>
                      {formatAmount('120000').formatted}
                    </b>
                  </span>

                  <Link
                    className='normal_btn text-dark rounded-full px-2'
                    href={nextURL}
                  >
                    Захиалах
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          <li className='flex flex-col gap-2'>
            <h2>Ажилтнууд</h2>

            <ul className='grid grid-cols-5 gap-6'>
              {[...new Array(7)].map((_, idx) => {
                const colStart = 5 - (idx % 5); // 5→1
                const justifyClass =
                  colStart === 1
                    ? 'justify-self-end'
                    : colStart === 5
                    ? 'justify-self-start'
                    : 'justify-self-center';

                // switch (colStart) {
                //   case 1:
                //     justifyClass = 'justify-self-start';
                //     break;
                //   case 2:
                //   case 3:
                //   case 4:
                //     justifyClass = 'justify-self-center';
                //     break;
                //   case 5:
                //     justifyClass = 'justify-self-end';
                //     break;
                // }

                return (
                  <li
                    key={idx}
                    className={['w-fit', justifyClass].join(' ')}
                  >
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
                );
              })}
            </ul>
          </li>

          <li className='flex flex-col gap-2'>
            <h2>Цагийн хуваарь</h2>

            <ul className='w-96'>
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

            <p>
              Хан-Уул дүүрэг, 2-р хороо,"АПУ" ХХК-ийн замын эсрэг талд, 75-р
              сургуулийн хойно 35Б байр
            </p>

            <SavedLocation
              initialLat='47.9132113622388'
              initialLng='106.8814355073016'
            />
          </li>

          <li className='flex flex-col gap-2'>
            <h2>Сэтгэгдэл</h2>

            <ul className='grid grid-cols-2 gap-x-4.5 gap-y-12'>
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

        <div className='sticky top-20 h-fit self-start flex flex-col bg-white border shadow-md rounded-2xl'>
          <div className='flex flex-col gap-4.5 border-b px-6 py-4'>
            <div className='flex items-center gap-4.5'>
              <Photo
                className='min-w-20 min-h-20 w-20 h-20 rounded'
                image='/logos/logo_17.jpg'
                noIMG_URL
              />

              <h2 className='leading-none'>Milyy Beauty Lounge</h2>
            </div>

            <p>
              Lorem ipsum dolor sit amet consectetur. Fermentum mattis quam
              sagittis nulla. Facilisis donec imperdiet duis nibh porttitor in
              donec adipiscing scelerisque.
            </p>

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

            <Link
              className='first_btn w-full text-center rounded-lg py-2 hover:bg-white'
              href={nextURL}
            >
              Захиалах
            </Link>
          </div>

          <ul className='flex flex-col gap-3 px-6 py-4'>
            <li className='flex items-center gap-2'>
              <RiInstagramLine
                size={20}
                color='var(--primary-color)'
              />
              72111321
            </li>
            <li className='flex items-center gap-2'>
              <RiFacebookCircleLine
                size={20}
                color='var(--primary-color)'
              />
              www.facebook.com/Milyybeautylounge/
            </li>
            <li className='flex items-center gap-2'>
              <CallingPhoneIcon /> www.instagram.com/Milyybeautylounge/
            </li>
            <li className='flex gap-2'>
              <span className='mt-[4px]'>
                <LocationIcon size={20} />
              </span>
              Салбар 1: Улаанбаатар, Сүхбаатар, 2-р хороо, Аз хур номын дэлгүүр
            </li>
            <li className='flex gap-2'>
              <span className='mt-[4px]'>
                <LocationIcon size={20} />
              </span>
              Салбар 2: www.timex.mn/ milyybeautyloungebranch2/
            </li>
          </ul>
        </div>
      </div>
    </BaseLayout>
  );
};

export default Booking;
