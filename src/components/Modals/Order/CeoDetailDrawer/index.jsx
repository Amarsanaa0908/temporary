'use client';

import { useState } from 'react';
import { Drawer, Photo } from '@/ui';
import Box from '@/utils/Box';
import { useOrderContext } from '@/context/OrderContext';
import CurrentOrder from './CurrentOrder';
import PrevOrder from './PrevOrder';

const CeoDetailDrawer = () => {
  const { orderID, openDetail, setIsLoading, handleVisibleDetailDrawer } =
    useOrderContext();

  const [prevOrder, setPrevOrder] = useState(false);

  return (
    <Drawer
      title='Захиалгын дэлгэрэнгүй'
      open={openDetail}
      onClose={() => handleVisibleDetailDrawer()}
    >
      <div className='sm:w-[540px] flex flex-col gap-4.5'>
        <Box noDivider>
          <div className='flex items-center gap-4'>
            <Photo
              className='w-12 h-12'
              image='https://i.pinimg.com/736x/ce/0d/02/ce0d02abe73cf1bb54bb7afd17d01caa.jpg'
              avatar
              noIMG_URL
            />

            <span className='flex flex-col'>
              <p>Bae Suzy</p>
              <b className='font-medium'>12345678</b>
            </span>
          </div>

          <ul className='grid grid-cols-3 gap-4.5 text-gray-500 mt-4.5'>
            <li className='flex flex-col justify-between text-center'>
              Бүртгүүлж байсан удаа <b className='text-dark'>1</b>
            </li>

            <li className='flex flex-col justify-between text-center'>
              Сүүлд бүртгүүлсэн <b className='text-dark'>2024-01-09</b>
            </li>

            <li className='flex flex-col justify-between text-center'>
              Анх бүртгүүлсэн <b className='text-dark'>2024-01-09</b>
            </li>
          </ul>
        </Box>

        <div>
          <div className='grid grid-cols-2 mb-2'>
            <button
              className='text_btn w-full flex-col items-center gap-2'
              onClick={() => setPrevOrder(false)}
            >
              <p>Одоо</p>

              <div
                className={[
                  'w-full h-1 rounded-xl',
                  prevOrder ? 'bg-gray-300' : 'bg-primary',
                ].join(' ')}
              />
            </button>

            <button
              className='text_btn w-full flex-col items-center gap-2'
              onClick={() => setPrevOrder(true)}
            >
              <p>Өмнөх</p>

              <div
                className={[
                  'w-full h-1 rounded-xl',
                  prevOrder ? 'bg-primary' : 'bg-gray-300',
                ].join(' ')}
              />
            </button>
          </div>

          {prevOrder ? (
            <PrevOrder />
          ) : (
            <CurrentOrder
              id={orderID}
              setIsLoading={setIsLoading}
            />
          )}
        </div>
      </div>
    </Drawer>
  );
};

export default CeoDetailDrawer;
