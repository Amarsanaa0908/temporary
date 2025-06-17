'use client';

import { createUUID } from '@/lib/helper';
import { Photo } from '@/ui';
import { UsersIcon } from '@/utils/icons';
import { useGuestContext } from '@/context/GuestContext';
import GuestLayout from '@/layouts/GuestLayout';

const Employees = ({ title }) => {
  const { chosenEmployee, setChosenEmployee } = useGuestContext();

  const ItemWrapper = ({ children, chosen }) => (
    <button
      className={[
        'normal_btn !text-dark !shadow-none w-44 sm:w-48 h-40 sm:h-44 flex-col gap-2 transition-transform duration-300 hover:scale-110 hover:outline-gray-100',
        chosenEmployee === chosen ? '!outline-primary' : '',
      ].join(' ')}
      onClick={() => setChosenEmployee(chosen)}
    >
      {children}
    </button>
  );

  return (
    <GuestLayout
      title={title}
      nextPage='time'
    >
      <div className='flex justify-evenly lg:justify-start flex-wrap gap-8 mx-auto'>
        <ItemWrapper chosen='anyone'>
          <div className='w-16 h-16 flex justify-center items-center bg-gray-200 rounded-full'>
            <UsersIcon />
          </div>

          <b className='leading-none'>
            Хэн ч байж <br /> болно
          </b>
        </ItemWrapper>

        {[...new Array(6)].map((_, idx) => (
          <ItemWrapper
            key={createUUID()}
            chosen={idx}
          >
            <Photo
              className='w-16 h-16'
              image='/logos/logo_17.jpg'
              noIMG_URL
            />

            <div>
              <b>Employee {idx}</b>
              <p className='leading-none text-gray-500 text-sm'>Nail Artist</p>
            </div>
          </ItemWrapper>
        ))}
      </div>
    </GuestLayout>
  );
};

export default Employees;
