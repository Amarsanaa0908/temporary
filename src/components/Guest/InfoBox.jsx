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
import { useGuestContext } from '@/context/GuestContext';

const ADVANCE_PAYMENT = 24000;

const InfoBox = () => {
  const pathname = usePathname();

  const {
    states: { chosenServices, chosenEmployee, chosenTime, chosenDate },
    fetchers: { fetchInfo },
    functions: { calculateTotal },
  } = useGuestContext();

  const [info, setInfo] = useState({});

  useEffect(() => {
    fetchInfo(setInfo);
  }, []);

  const getEndTime = () => {
    const servicesTime = chosenServices.reduce(
      (acc, curr) => acc + curr.duration,
      ''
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
            <TimeIcon size={18} /> {chosenTime} ~ {getEndTime(chosenTime, 90)}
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

        <ul className='flex flex-col gap-1 font-medium'>
          <li className='flex justify-between'>
            <p>Нийт</p>
            <p>{formatAmount(calculateTotal().price).formatted}</p>
          </li>

          {String(pathname).includes('confirm') && (
            <>
              <li className='flex justify-between text-primary'>
                <p>Урьдчилгаа төлбөр</p>
                <p>{formatAmount(ADVANCE_PAYMENT).formatted}</p>
              </li>
              <li className='flex justify-between'>
                <p>Үлдэгдэл төлбөр</p>
                <p>
                  {
                    formatAmount(calculateTotal().price - ADVANCE_PAYMENT)
                      .formatted
                  }
                </p>
              </li>
            </>
          )}
        </ul>

        {String(pathname).includes('confirm') && (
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
                Урьдчилгаа {formatAmount(ADVANCE_PAYMENT).formatted}-ийг
                төлсөнөөр таны захиалга баталгаажих болно.
              </li>

              <li>
                Захиалгаа цуцалсан тохиолдолд урьдчилгаа төлбөр буцаж
                <b className='text-red-500'> олгогдохгүй</b> болохыг анхаарна
                уу.
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default InfoBox;
