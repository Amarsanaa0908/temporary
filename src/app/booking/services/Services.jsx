'use client';

import { formatAmount } from '@/lib/helper';
import { useBookingContext } from '@/context/BookingContext';
import BookingLayout from '@/layouts/BookingLayout';

const Services = ({ title }) => {
  const { chosenServices, setChosenServices } = useBookingContext();

  const chooseServiceHandler = (index) => {
    if (chosenServices.includes(index)) {
      setChosenServices((prev) => prev.filter((idx) => idx !== index));
    } else {
      setChosenServices((prev) => [...prev, index]);
    }
  };

  return (
    <BookingLayout
      title={title}
      nextPage='employees'
    >
      <ul className='flex gap-4.5 text-sm mb-1'>
        <li className='bg-dark text-white rounded-full px-2 py-1'>
          Үс арчилгаа
        </li>
        <li className='bg-gray-200 rounded-full px-2 py-1'>Гоо сайхан</li>
        <li className='bg-gray-200 rounded-full px-2 py-1'>Маникьюр</li>
      </ul>

      <div className='flex flex-col gap-4.5'>
        {[...new Array(5)].map((_, idx) => (
          <button
            key={idx}
            className={[
              'normal_btn !text-dark !shadow-none w-full h-fit justify-between text-left rounded-2xl px-6 py-4 transition-transform duration-300 hover:scale-[1.028] hover:outline-gray-100',
              chosenServices.includes(idx) ? '!outline-primary' : '',
            ].join(' ')}
            onClick={() => chooseServiceHandler(idx)}
          >
            <span>
              <b className='font-medium'>Үс будалт</b>
              <p className='text-gray-500 text-sm'>1 цаг</p>
              <b className='block font-medium mt-2'>
                {formatAmount('120000').formatted}
              </b>
            </span>

            <span className='text-2xl border rounded-xl px-3 py-1'>+</span>
          </button>
        ))}
      </div>
    </BookingLayout>
  );
};

export default Services;
