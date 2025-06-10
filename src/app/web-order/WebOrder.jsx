'use client';

import SavedLocation from '@/components/iMap/SavedLocation';
import BaseLayout from '@/layouts/BaseLayout';
import { formatAmount } from '@/lib/helper';
import { Photo } from '@/ui';
import { useSearchParams } from 'next/navigation';

const WebOrder = () => {
  const searchParams = useSearchParams();
  const orgID = searchParams.get('org');

  return (
    <BaseLayout>
      <div className='grid grid-cols-[4fr_2fr] gap-8 px-4 md:px-10 py-6'>
        <div className='col-span-2'>
          <div>
            <h1>Milyy Beauty Lounge</h1>

            <div>
              <span>Үнэлгээ</span>
              <span>Туршлага</span>
            </div>
          </div>
        </div>

        <Photo
          className='col-span-2 h-64'
          image='https://images.pexels.com/photos/709552/pexels-photo-709552.jpeg'
          noIMG_URL
        />

        <ul className='flex flex-col gap-8'>
          <li className='flex flex-col gap-4.5'>
            <h2>Үйлчилгээнүүд</h2>

            <ul className='flex gap-4.5 text-sm'>
              <li className='bg-dark text-white rounded-full px-2'>
                Үс арчилгаа
              </li>
              <li className='bg-gray-200 rounded-full px-2'>Гоо сайхан</li>
              <li className='bg-gray-200 rounded-full px-2'>Маникьюр</li>
            </ul>

            <ul className='flex flex-col gap-4.5'>
              {[...new Array(5)].map((_, idx) => (
                <li
                  key={idx}
                  className='flex justify-between items-center border rounded-2xl px-6 py-4'
                >
                  <div>
                    <b className='font-medium'>Үс будалт</b>
                    <p className='text-gray-500 text-sm'>1 цаг</p>
                    <b className='block font-medium mt-2'>
                      {formatAmount('120000').formatted}
                    </b>
                  </div>

                  <button className='normal_btn text-dark rounded-full'>
                    Захиалах
                  </button>
                </li>
              ))}
            </ul>
          </li>

          <li className='flex flex-col gap-4.5'>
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
                      <b className='absolute -bottom-4 right-1/2 translate-x-1/2 bg-white text-sm border rounded-full px-1'>
                        5.0
                      </b>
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
                  <b className='font-medium'>Даваа</b>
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

            <SavedLocation />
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

            <h2>4.9</h2>

            <button className='first_btn w-full'>Захиалах</button>
          </div>

          <ul className='px-6 py-4'>
            {[...new Array(5)].map((_, idx) => (
              <li key={idx}>facebook.com</li>
            ))}
          </ul>
        </div>
      </div>
    </BaseLayout>
  );
};

export default WebOrder;
