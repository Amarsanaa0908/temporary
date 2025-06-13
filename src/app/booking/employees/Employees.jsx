'use client';

import { createUUID } from '@/lib/helper';
import { Photo } from '@/ui';
import { UsersIcon } from '@/utils/icons';
import { useBookingContext } from '@/context/BookingContext';
import BookingLayout from '@/layouts/BookingLayout';

const Employees = ({ title }) => {
  const { chosenEmployee, setChosenEmployee } = useBookingContext();

  return (
    <BookingLayout
      title={title}
      nextPage='time'
    >
      <div className='flex flex-wrap gap-8'>
        <button
          className={[
            'normal_btn !shadow-none w-48 h-44 flex-col gap-2 text-dark transition-transform duration-300 hover:scale-105 hover:outline-gray-100',
            chosenEmployee === 'anyone' ? '!outline-primary' : '',
          ].join(' ')}
          onClick={() => setChosenEmployee('anyone')}
        >
          <div className='w-16 h-16 flex justify-center items-center bg-gray-200 rounded-full'>
            <UsersIcon />
          </div>

          <b className='leading-none'>
            Хэн ч байж <br /> болно
          </b>
        </button>

        {[...new Array(6)].map((_, idx) => (
          <button
            key={createUUID()}
            className={[
              'normal_btn !text-dark !shadow-none w-48 h-44 flex-col gap-2 transition-transform duration-300 hover:scale-110 hover:outline-gray-100',
              chosenEmployee === idx ? '!outline-primary' : '',
            ].join(' ')}
            onClick={() => setChosenEmployee(idx)}
          >
            <Photo
              className='w-16 h-16 rounded'
              image='/logos/logo_17.jpg'
              noIMG_URL
            />

            <div>
              <b>Сараа</b>
              <p className='leading-none text-gray-500 text-sm'>Nail Artist</p>
            </div>
          </button>
        ))}
      </div>
    </BookingLayout>
  );
};

export default Employees;
