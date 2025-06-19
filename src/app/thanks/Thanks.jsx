'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import {
  createUUID,
  formatAmount,
  formatMinutesToTime,
  getIfEmpty,
} from '@/lib/helper';
import { CalendarIcon, PersonIcon, StarOutline, TimeIcon } from '@/utils/icons';
import { Photo } from '@/ui';
import { apiList, callGet } from '@/axios/api';
import BaseLayout from '@/layouts/BaseLayout';

const Thanks = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const [data, setData] = useState({});

  useEffect(() => {
    callGet(`${apiList.guest}/order?id=${id}`).then((res) => {
      if (res?.status) {
        setData(res.data);
      }
    });
  }, []);

  const calculateTotal = () => {
    let total = { duration: 0, price: 0, prePayment: 0 };

    if (data?.services) {
      data.services.forEach((service) => {
        total.duration += parseInt(service.duration);
        total.price += parseInt(service.price);
        total.prePayment += parseInt(service.prePayment);
      });
    }

    return total;
  };

  return (
    <BaseLayout
      shownBackground
      onThanks
    >
      <div className='h-full grid place-content-center p-4.5'>
        <div className='sm:w-[480px] flex flex-col gap-4.5 bg-white border shadow-md rounded-2xl px-6 py-4'>
          <div className='flex items-center gap-4.5'>
            <Photo
              className='min-w-20 min-h-20 w-20 h-20'
              image={data.orgImage}
              rounded
            />

            <span>
              <b className='leading-none'>{getIfEmpty(data.orgName, true)}</b>

              <div className='flex items-center text-sm'>
                <p className='mr-1'>4.9</p>

                {[...new Array(4)].map((_) => (
                  <StarOutline
                    key={createUUID()}
                    color='#F79009'
                    size={16}
                  />
                ))}
              </div>

              <p className='text-xs text-gray-500'>
                {getIfEmpty(data.address, true)}
              </p>
            </span>
          </div>

          <ul className='flex flex-col gap-2 text-sm font-medium'>
            {data.employeeName && (
              <li className='flex items-center gap-2'>
                <span className='-m-1'>
                  <PersonIcon size={22} />
                </span>

                {data.employeeName}
              </li>
            )}

            {data.startDate && data.endDate && (
              <>
                <li className='flex items-center gap-2'>
                  <span className='-m-1'>
                    <CalendarIcon />
                  </span>

                  {moment(data.startDate).format(dateFormats.WITHOUT_TIME)}
                </li>

                <li className='flex items-center gap-[6px]'>
                  <TimeIcon size={18} />
                  {`${moment(data.startDate).format('HH:mm')} ~ `}
                  {moment(data.endDate).format('HH:mm')}
                </li>
              </>
            )}
          </ul>

          <div className='flex flex-col gap-3'>
            <ul className='flex flex-col gap-2 text-sm'>
              {data.services?.length > 0 ? (
                data.services.map((service) => (
                  <li
                    key={createUUID()}
                    className='flex justify-between items-center border-b pb-2'
                  >
                    <span>
                      <b className='font-medium'>{service.name}</b>
                      <p className='text-gray-500 text-xs'>
                        {formatMinutesToTime(service.duration)}
                      </p>
                    </span>

                    <b className='font-medium'>
                      {formatAmount(service.price).formatted}
                    </b>
                  </li>
                ))
              ) : (
                <p className='text-gray-500 border-b pb-2'>
                  Үйлчилгээ сонгоогүй байна
                </p>
              )}
            </ul>

            <ul className='flex flex-col text-sm'>
              {calculateTotal().prePayment > 0 && (
                <>
                  <li className='flex justify-between'>
                    <p>Нийт</p>
                    <p>{formatAmount(calculateTotal().price).formatted}</p>
                  </li>

                  <li className='flex justify-between'>
                    <p>Урьдчилгаа</p>
                    <p className='text-red-500'>
                      -{formatAmount(calculateTotal().prePayment).formatted}
                    </p>
                  </li>
                </>
              )}

              <li className='flex justify-between text-primary text-base font-medium mt-1'>
                <p>Төлөх дүн</p>
                <p>
                  {
                    formatAmount(
                      calculateTotal().price - calculateTotal().prePayment
                    ).formatted
                  }
                </p>
              </li>
            </ul>
          </div>
        </div>

        <center className='text-gray-400 mt-3'>
          Манай үйлчилгээг сонгосон таньд баярлалаа 🙂
        </center>
      </div>
    </BaseLayout>
  );
};

export default Thanks;
