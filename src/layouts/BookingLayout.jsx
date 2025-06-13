'use client';

import { useEffect, useState, useTransition } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { TbAlertTriangleFilled, TbArrowLeft } from 'react-icons/tb';
import { createUUID, formatAmount } from '@/lib/helper';
import { Photo } from '@/ui';
import {
  CalendarIcon,
  ChevronArrow,
  StarOutline,
  TimeIcon,
} from '@/utils/icons';
import { useBookingContext } from '@/context/BookingContext';
import BaseLayout from './BaseLayout';

const BookingLayout = ({ children, title, nextPage }) => {
  const router = useRouter();
  const pathname = usePathname();

  const {
    lastPageIdx,
    chosenServices,
    chosenTime,
    chosenDate,
    getGotoURL,
    setLastPageIdx,
  } = useBookingContext();

  const [isPending, startTransition] = useTransition();
  const [reload, setReload] = useState(false);

  useEffect(() => {
    if (!isPending) {
      setReload(false);
    }
  }, [isPending]);

  useEffect(() => {
    if (lastPageIdx === 0) {
      setReload(true);

      startTransition(() => {
        router.push(getGotoURL('services'));
      });
    }
  }, [lastPageIdx, router]);

  const PAGE_WAY = [
    { name: 'Үйлчилгээ', url: '/services' },
    { name: 'Ажилтан', url: '/employees' },
    { name: 'Цаг', url: '/time' },
    { name: 'Баталгаажуулалт', url: '/confirm' },
  ];

  const gotoNextPage = () => {
    setReload(true);
    setLastPageIdx((prev) => prev + 1);

    startTransition(() => {
      router.push(getGotoURL(nextPage));
    });
  };

  const findIdxNowURL = () => {
    const nowURL = '/' + String(pathname).split('/')[2];

    return PAGE_WAY.findIndex((item) => item.url === nowURL);
  };

  const pageWayOnClick = (url) => {
    setReload(true);

    startTransition(() => {
      router.push(getGotoURL(url));
    });
  };

  return (
    <BaseLayout onBooking>
      <div className='px-4 md:px-10 pt-8 pb-12'>
        <div className='flex items-center gap-6 mb-6'>
          <button
            className='normal_btn h-auto text-dark outline-none p-0'
            onClick={() => router.back()}
          >
            <TbArrowLeft size={24} />
          </button>

          <ul className=' flex items-center gap-2'>
            {PAGE_WAY.map((item, idx) => (
              <li className='flex items-center text-sm'>
                <button
                  key={idx}
                  className={[
                    'text_btn mr-1',
                    reload
                      ? []
                      : [
                          idx > lastPageIdx
                            ? 'pointer-events-none text-gray-400'
                            : '',
                          idx === findIdxNowURL()
                            ? 'pointer-events-none text-primary font-medium'
                            : '',
                        ],
                  ]
                    .flat()
                    .join(' ')}
                  onClick={() => pageWayOnClick(item.url)}
                >
                  {item.name}
                </button>

                {PAGE_WAY.length === idx + 1 || <ChevronArrow size={16} />}
              </li>
            ))}
          </ul>
        </div>

        <div className='grid grid-cols-[4fr_2fr] gap-8'>
          {reload ? (
            <div className='grid place-content-center'>
              <span className='load_spinner w-8' />
            </div>
          ) : (
            <div className='flex flex-col gap-2'>
              <h2 className='font-semibold'>{title}</h2>

              {children}
            </div>
          )}

          <div className='sticky top-20 h-fit self-start flex flex-col bg-white border shadow-md rounded-2xl'>
            <div className='flex flex-col gap-4.5 px-6 py-4'>
              <div className='flex items-center gap-4.5'>
                <Photo
                  className='min-w-20 min-h-20 w-20 h-20 rounded'
                  image='/logos/logo_17.jpg'
                  noIMG_URL
                />

                <span>
                  <b className='leading-none'>Milyy Beauty Lounge</b>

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
                    Хан-Уул дүүрэг, 2-р хороо,"АПУ" ХХК-ийн замын эсрэг талд,
                    75-р сургуулийн хойно 35Б байр
                  </p>
                </span>
              </div>

              {nextPage === 'end' && (
                <ul className='text-sm font-medium'>
                  <li className='flex items-center gap-2'>
                    <span className='-m-1'>
                      <CalendarIcon />
                    </span>
                    {chosenDate}
                  </li>
                  <li className='flex items-center gap-[6px] mt-2'>
                    <TimeIcon size={18} /> 00:10 ~ 00:
                    {String(chosenTime).padStart(2, '0')}
                  </li>
                </ul>
              )}

              <div className='flex flex-col gap-3'>
                <ul className='flex flex-col gap-2 text-sm'>
                  {chosenServices?.length > 0 ? (
                    chosenServices.map((_) => (
                      <li
                        key={createUUID()}
                        className='flex justify-between items-center border-b pb-2'
                      >
                        <span>
                          <b className='font-medium'>Үс будалт</b>
                          <p className='text-gray-500 text-xs'>1 цаг</p>
                        </span>

                        <b className='font-medium'>
                          {formatAmount('120000').formatted}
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
                    <p>{formatAmount('120000').formatted}</p>
                  </li>

                  {nextPage === 'end' && (
                    <>
                      <li className='flex justify-between text-primary'>
                        <p>Урьдчилгаа төлбөр</p>
                        <p>{formatAmount('120000').formatted}</p>
                      </li>
                      <li className='flex justify-between'>
                        <p>Үлдэгдэл төлбөр</p>
                        <p>{formatAmount('120000').formatted}</p>
                      </li>
                    </>
                  )}
                </ul>

                {nextPage === 'end' && (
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
                        Урьдчилгаа 24’000₮-ийг төлсөнөөр таны захиалга
                        баталгаажих болно.
                      </li>

                      <li>
                        Захиалгаа цуцалсан тохиолдолд урьдчилгаа төлбөр буцаж
                        <b className='text-red-500'> олгогдохгүй</b> болохыг
                        анхаарна уу.
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {nextPage === 'end' || (
                <button
                  className='first_btn w-full'
                  onClick={gotoNextPage}
                >
                  Үргэлжлүүлэх
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};

export default BookingLayout;
