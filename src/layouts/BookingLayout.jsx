'use client';

import { useEffect, useTransition } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { TbArrowLeft } from 'react-icons/tb';
import { createUUID, formatAmount, formatMinutesToTime } from '@/lib/helper';
import { Photo } from '@/ui';
import { ChevronArrow } from '@/utils/icons';
import { useBookingContext } from '@/context/BookingContext';
import BaseLayout from './BaseLayout';
import InfoBox from '@/components/Booking/InfoBox';

const BREADCRUMB = [
  { name: 'Ажилтан', url: '/employees' },
  { name: 'Үйлчилгээ', url: '/services' },
  { name: 'Цаг', url: '/time' },
  { name: 'Баталгаажуулалт', url: '/confirm' },
];

const BookingLayout = ({ children, title, nextPage }) => {
  const router = useRouter();
  const pathname = usePathname();

  const {
    APP_TEXT,
    states: {
      pageReload,
      lastPageIdx,
      chosenServices,
      chosenEmployee,
      chosenTime,
      chosenDate,
    },
    setters: { setPageReload, setLastPageIdx },
    functions: { getGotoURL, calculateTotal },
  } = useBookingContext();

  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (pageReload) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  }, [pageReload]);

  useEffect(() => {
    if (!isPending) {
      setPageReload(false);
    }
  }, [isPending]);

  useEffect(() => {
    setPageReload(true);

    startTransition(() => {
      let gotoFirst = false;

      switch (String(pathname).split('/')[2]) {
        case 'employees':
          if (!chosenServices.length > 0) gotoFirst = true;
          break;

        case 'services':
          if (!chosenEmployee?.id) gotoFirst = true;
          break;

        case 'time':
          if (!(chosenServices.length > 0 && chosenEmployee?.id))
            gotoFirst = true;
          break;

        case 'confirm':
          if (
            !(
              chosenServices.length > 0 &&
              chosenEmployee?.id &&
              chosenDate &&
              chosenTime
            )
          )
            gotoFirst = true;
          break;
      }

      if (gotoFirst) {
        router.push(getGotoURL());
      }
    });
  }, []);

  const findIdxNowURL = () => {
    const nowURL = '/' + String(pathname).split('/')[2];

    return BREADCRUMB.findIndex((item) => item.url === nowURL);
  };

  const gotoNextPage = () => {
    setPageReload(true);
    setLastPageIdx((prev) => prev + 1);

    startTransition(() => {
      router.push(getGotoURL(nextPage));
    });
  };

  const goBackHandler = () => {
    setPageReload(true);

    startTransition(() => {
      if (findIdxNowURL() === 0) {
        router.push(getGotoURL());
      } else {
        router.push(getGotoURL(BREADCRUMB[findIdxNowURL() - 1].url));
      }
    });
  };

  const nextPageIsAllowed = (which) => {
    let res = {
      disabled: false,
      text: '',
    };

    switch (findIdxNowURL()) {
      case 0:
        res = {
          disabled: !chosenServices?.length > 0,
          text:
            chosenServices?.length > 0
              ? 'Үргэлжлүүлэх'
              : 'Үйлчилгээгээ сонгоно уу',
        };
        break;

      case 1:
        res = {
          disabled: !chosenEmployee?.id,
          text: chosenEmployee?.id ? 'Үргэлжлүүлэх' : 'Ажилтнаа сонгоно уу',
        };
        break;

      case 2:
        res = {
          disabled: !(chosenTime && chosenDate),
          text: chosenTime && chosenDate ? 'Захиалах' : 'Цагаа сонгоно уу',
        };
        break;
    }

    switch (which) {
      case 'disabled':
        return res.disabled;
      case 'text':
        return res.text;
    }
  };

  const pageWayOnClick = (url) => {
    setPageReload(true);

    startTransition(() => router.push(getGotoURL(url)));
  };

  return (
    <BaseLayout onBooking>
      <div className='px-4.5 md:px-12 xl:px-48 pt-8 pb-40 lg:pb-12'>
        <div className='hidden lg:flex items-center gap-6 mb-6'>
          <button
            className='normal_btn h-auto text-dark outline-none p-0'
            onClick={goBackHandler}
          >
            <TbArrowLeft size={24} />
          </button>

          <ul className='flex items-center gap-2'>
            {BREADCRUMB.map((item, idx) => (
              <li
                key={createUUID()}
                className='flex items-center text-sm'
              >
                <button
                  key={idx}
                  className={[
                    'text_btn mr-1',
                    pageReload
                      ? ['pointer-events-none']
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

                {BREADCRUMB.length === idx + 1 || <ChevronArrow size={16} />}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={
            nextPage === 'end'
              ? 'flex justify-center items- gap-16'
              : 'grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] xl:grid-cols-[minmax(0,4fr)_minmax(0,2fr)] gap-8'
          }
        >
          {pageReload ? (
            <div className='h-screen grid place-content-center'>
              <span className='load_spinner w-8' />
            </div>
          ) : (
            <div className='flex flex-col gap-4.5'>
              <div
                className={[
                  'flex items-center gap-3',
                  nextPage === 'end' ? 'lg:hidden' : '',
                ].join(' ')}
              >
                <button
                  className='normal_btn lg:hidden h-auto text-dark outline-none p-0'
                  onClick={goBackHandler}
                >
                  <TbArrowLeft size={24} />
                </button>

                <b className='font-medium text-xl lg:text-2xl'>{title}</b>
              </div>

              {children}
            </div>
          )}

          <div
            className={[
              'sticky top-20 h-fit hidden lg:flex flex-col gap-6',
              nextPage === 'end' ? 'w-[428px]' : '',
            ].join(' ')}
          >
            {(nextPage === 'end' && pageReload) || (
              <div className='flex flex-col gap-4.5 bg-white border shadow-md rounded-2xl px-6 py-4'>
                <InfoBox />

                {nextPage === 'end' || (
                  <button
                    className='first_btn w-full'
                    disabled={nextPageIsAllowed('disabled') || pageReload}
                    onClick={gotoNextPage}
                  >
                    {nextPageIsAllowed('text')}
                  </button>
                )}
              </div>
            )}

            {nextPage === 'end' || (
              <div className='flex flex-col items-center'>
                <Photo
                  className='w-[92px] h-[92px]'
                  image='/images/app_qr_code.png'
                  noIMG_URL
                />

                <b className='w-48 font-medium text-center'>{APP_TEXT}</b>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className='fixed bottom-0 right-0 left-0 lg:hidden bg-white shadow-top_md rounded-t-2xl'>
        {nextPage === 'end' || (
          <div className='flex justify-between items-center p-4 pb-1'>
            {chosenServices?.length > 0 ? (
              <>
                <ul>
                  <li>
                    Үнэ: <b>{formatAmount(calculateTotal().price).formatted}</b>
                  </li>

                  <li className='flex items-center gap-1 text-gray-500 text-sm'>
                    {chosenServices.length} үйлчилгээ
                    <p className='text-xl leading-none mb-1'>•</p>
                    {formatMinutesToTime(calculateTotal().duration)}
                  </li>
                </ul>

                <button
                  className='lg:hidden first_btn text-center text-sm rounded-lg px-2 py-1 hover:bg-white'
                  disabled={nextPageIsAllowed('disabled') || pageReload}
                  onClick={gotoNextPage}
                >
                  {nextPageIsAllowed('text')}
                </button>
              </>
            ) : (
              <p className='w-full text-orange-300 text-center text-sm'>
                Үйлчилгээгээ сонгоно уу
              </p>
            )}
          </div>
        )}

        <div className='flex flex-col items-center gap-1 text-center border-t p-3 pb-2'>
          <div className='flex gap-3'>
            <a
              href='https://play.google.com/store/apps/details?id=mn.timex.timex'
              target='_blank'
              rel='noopener noreferrer'
            >
              <Photo
                className='w-[100px]'
                image='/images/store_google.svg'
                noIMG_URL
              />
            </a>

            <a
              href='https://apps.apple.com/mn/app/timex-mn/id6470434425'
              target='_blank'
              rel='noopener noreferrer'
            >
              <Photo
                className='w-[100px]'
                image='/images/store_apple.svg'
                noIMG_URL
              />
            </a>
          </div>

          <b className='text-sm font-medium'>{APP_TEXT}</b>
        </div>
      </div>
    </BaseLayout>
  );
};

export default BookingLayout;
