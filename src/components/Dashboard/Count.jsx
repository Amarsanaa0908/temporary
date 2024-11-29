import { useEffect, useState } from 'react';
import { Photo } from '@/ui';
import { apiList, callGet } from '@/axios/api';
import { getIfEmpty } from '@/lib/helper';

const Count = ({ branchID }) => {
  const [data, setData] = useState();

  useEffect(() => {
    const mainAPI = apiList.dashboard + '/card';
    let apiURL = '';

    if (branchID) {
      apiURL = mainAPI + '?id=' + branchID;
    } else {
      apiURL = mainAPI;
    }

    callGet(apiURL).then((res) => {
      if (res?.status) {
        setData(res.data);
      }
    });
  }, [branchID]);

  return (
    <ul className='grid lg:grid-cols-3 gap-6'>
      <li
        className='border-2 border-dark_grey rounded-3xl p-4.5'
        style={{
          background:
            'radial-gradient(88.95% 88.95% at 50% 11.05%,rgba(236, 0, 255, 0.11) 7.19%,rgba(239, 204, 94, 0.12) 50.73%,rgba(64, 255, 61, 0.05) 77.62%,rgba(255, 255, 255, 0.15) 100%),#fff',
        }}
      >
        Нийт захиалгын тоо
        <p className='text-2xl font-semibold mt-2'>
          {getIfEmpty(data?.all?.cnt)}
        </p>
      </li>

      <li className='flex justify-between gap-2 bg-white border-2 border-dark_grey rounded-3xl p-4.5'>
        <div className='flex flex-col gap-2 text-sm'>
          Энэ 7 хоногт
          <p className='text-2xl font-semibold'>
            {getIfEmpty(data?.week?.cnt)}
          </p>
          <span className='flex items-end sm:items-center gap-2 text-gray-500'>
            Өмнөх 7 хоногоос
            <p
              className={[
                'w-fit h-fit text-dark rounded-full px-2',
                data?.week?.diffPercent < 0 ? 'bg-red-500/10' : 'bg-primary/10',
              ].join(' ')}
            >
              {getIfEmpty(data?.week?.diffPercent)}%
            </p>
          </span>
        </div>

        <Photo
          image='/images/mini_chart.svg'
          noIMG_URL
        />
      </li>

      <li className='flex justify-between gap-2 bg-white border-2 border-dark_grey rounded-3xl p-4.5'>
        <div className='flex flex-col gap-2 text-sm'>
          Энэ сард
          <p className='text-2xl font-semibold'>
            {getIfEmpty(data?.month?.cnt)}
          </p>
          <span className='flex items-end sm:items-center gap-2 text-gray-500'>
            Өмнөх сараас
            <p
              className={[
                'w-fit h-fit text-dark rounded-full px-2',
                data?.month?.diffPercent < 0
                  ? 'bg-red-500/10'
                  : 'bg-primary/10',
              ].join(' ')}
            >
              {getIfEmpty(data?.month?.diffPercent)}%
            </p>
          </span>
        </div>

        <div className='h-full flex justify-center items-center'>
          <Photo
            image='/images/mini_chart.svg'
            noIMG_URL
          />
        </div>
      </li>
    </ul>
  );
};

export default Count;
