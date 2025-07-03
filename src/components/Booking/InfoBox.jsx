'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { TbAlertTriangleFilled } from 'react-icons/tb';
import {
  createUUID,
  formatAmount,
  formatMinutesToTime,
  getIfEmpty,
} from '@/lib/helper';
import { CalendarIcon, PersonIcon, StarOutline, TimeIcon } from '@/utils/icons';
import { Photo } from '@/ui';
import { useBookingContext } from '@/context/BookingContext';

const InfoBox = () => {
  const pathname = usePathname();

  const {
    states: { chosenServices, chosenEmployee, chosenTime, chosenDate },
    fetchers: { fetchInfo },
    functions: { calculateTotal },
  } = useBookingContext();

  const [info, setInfo] = useState({});

  useEffect(() => {
    fetchInfo(setInfo);
  }, []);

  const getEndTime = () => {
    const servicesTime = chosenServices.reduce(
      (acc, curr) => acc + parseInt(curr.duration),
      0
    );

    const [hours, minutes] = chosenTime.split(':').map(Number);
    const date = new Date();

    date.setHours(hours);
    date.setMinutes(minutes + parseInt(servicesTime));

    const newHours = String(date.getHours()).padStart(2, '0');
    const newMinutes = String(date.getMinutes()).padStart(2, '0');

    return `${newHours}:${newMinutes}`;
  };

  return (
    <div className='flex flex-col gap-4.5'>
      <div className='flex items-center gap-4.5'>
        <Photo
          className='min-w-20 min-h-20 w-20 h-20'
          image={info?.profile}
          rounded
        />

        <span>
          <b className='leading-none'>{getIfEmpty(info?.name, true)}</b>

          <div className='flex items-center text-sm'>
            <p className='mr-1'>5.0</p>

            {[...new Array(5)].map((_) => (
              <StarOutline
                key={createUUID()}
                color='#F79009'
                size={16}
              />
            ))}
          </div>

          <p className='text-xs text-gray-500'>
            {getIfEmpty(info?.address, true)}
          </p>
        </span>
      </div>

      <ul className='flex flex-col gap-2 text-sm font-medium'>
        {chosenEmployee.id && (
          <li className='flex items-center gap-2'>
            <span className='-m-1'>
              <PersonIcon size={22} />
            </span>

            {chosenEmployee.employeeNickname}
          </li>
        )}

        {chosenDate && (
          <li className='flex items-center gap-2'>
            <span className='-m-1'>
              <CalendarIcon />
            </span>

            {chosenDate}
          </li>
        )}

        {chosenTime && (
          <li className='flex items-center gap-[6px]'>
            <TimeIcon size={18} />
            {`${chosenTime} ~ ${getEndTime()}`}
          </li>
        )}
      </ul>

      <div className='flex flex-col gap-3'>
        <ul className='flex flex-col gap-2 text-sm'>
          {chosenServices?.length > 0 ? (
            chosenServices.map((service) => (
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
                  {formatAmount(service.usageAmount).formatted}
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

          {calculateTotal().price > 0 && (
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
          )}
        </ul>

        {String(pathname).includes('confirm') &&
          calculateTotal().prePayment > 0 && (
            <div className='bg-[#F7900914] text-[#B54708] border border-[#FEC84B] rounded-xl p-4.5 mt-2'>
              <div className='flex items-center gap-2'>
                <TbAlertTriangleFilled
                  color='orange'
                  size={22}
                />

                <b>Анхааруулга</b>
              </div>

              <ul className='flex flex-col gap-3 list-disc text-sm ml-4 mt-1'>
                <li>
                  Урьдчилгаа{' '}
                  {formatAmount(calculateTotal().prePayment).formatted}
                  -ийг төлсөнөөр таны захиалга баталгаажих болно.
                </li>

                <li>
                  Захиалгаа цуцалсан тохиолдолд урьдчилгаа төлбөрийг буцаан
                  <b className='text-red-500'> олгохгүй</b> болохыг анхаарна уу.
                </li>
              </ul>
            </div>
          )}
      </div>
    </div>
  );
};

export default InfoBox;
