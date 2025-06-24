'use client';

import { useEffect, useState } from 'react';
import { FiCheck, FiPlus } from 'react-icons/fi';
import { formatAmount, formatMinutesToTime, getIfEmpty } from '@/lib/helper';
import { useHorizontalScrolling } from '@/lib/hook/horizontalScrolling';
import { ChevronArrow } from '@/utils/icons';
import { useBookingContext } from '@/context/BookingContext';
import BookingLayout from '@/layouts/BookingLayout';

const Services = ({ title }) => {
  const {
    states: { pageReload, chosenSerType, chosenServices },
    setters: { setChosenSerType, setChosenServices },
    fetchers: { fetchServiceTypes, fetchServices },
  } = useBookingContext();

  const { wrapperRef, canScrollLeft, canScrollRight, scrollHandler } =
    useHorizontalScrolling({ pageReload });

  const [serviceTypes, setServiceTypes] = useState([]);
  const [services, setServices] = useState({ data: [], totalLength: 0 });
  const [isAllServices, setIsAllServices] = useState(false);

  useEffect(() => {
    fetchServiceTypes(setServiceTypes);
    fetchServices(setServices, isAllServices);
  }, [chosenSerType, isAllServices]);

  const chooseServiceHandler = (service) => {
    if (chosenServices.some((ser) => ser.id === service.id)) {
      setChosenServices((prev) => prev.filter((ser) => ser.id !== service.id));
    } else {
      setChosenServices((prev) => [...prev, service]);
    }
  };

  return (
    <BookingLayout
      title={title}
      nextPage='employees'
    >
      <div className='w-[calc(100vw-42px)] sm:w-[calc(100vw-84px)] lg:w-full relative mb-1'>
        <div
          ref={wrapperRef}
          className='overflow-hidden flex gap-3 text-sm text-nowrap'
        >
          {serviceTypes.map((type) => (
            <button
              key={type.code}
              className={[
                'normal_btn !shadow-none h-auto rounded-full py-1 m-1',
                chosenSerType === type.code
                  ? '!bg-dark !text-white'
                  : 'bg-gray-200 text-dark',
              ].join(' ')}
              onClick={() =>
                setChosenSerType(chosenSerType === type.code ? '' : type.code)
              }
            >
              {type.name}
            </button>
          ))}
        </div>

        {canScrollLeft && (
          <button
            className='group first_btn absolute top-1/2 left-0 -translate-y-1/2 h-auto opacity-80 p-1'
            onClick={() => scrollHandler('left')}
          >
            <ChevronArrow
              rotate='left'
              styles='stroke-white group-hover:stroke-primary'
            />
          </button>
        )}

        {canScrollRight && (
          <button
            className='group first_btn absolute top-1/2 right-0 -translate-y-1/2 h-auto opacity-80 p-1'
            onClick={() => scrollHandler('right')}
          >
            <ChevronArrow styles='stroke-white group-hover:stroke-primary' />
          </button>
        )}
      </div>

      <div className='flex flex-col gap-4.5'>
        {services?.data?.length > 0 ? (
          services.data.map((service) => (
            <button
              key={service.id}
              className={[
                'normal_btn !text-dark !shadow-none w-full h-fit justify-between text-left rounded-2xl px-6 py-4 transition-transform duration-300 hover:scale-[1.028] hover:outline-gray-100',
                chosenServices.some((ser) => ser.id === service.id)
                  ? '!bg-primary/10 !outline-primary'
                  : '',
              ].join(' ')}
              onClick={() => chooseServiceHandler(service)}
            >
              <span>
                <b className='font-medium'>{service.name}</b>
                <p className='text-gray-500 text-sm'>
                  {formatMinutesToTime(service.duration)}
                </p>
                <b className='block font-medium mt-2'>
                  {formatAmount(service.price).formatted}
                </b>
              </span>

              <span
                className={[
                  'text-2xl border rounded-xl p-[6px]',
                  chosenServices.some((ser) => ser.id === service.id)
                    ? 'border-green-600'
                    : '',
                ].join(' ')}
              >
                {chosenServices.some((ser) => ser.id === service.id) ? (
                  <FiCheck
                    color='green'
                    size={18}
                  />
                ) : (
                  <FiPlus size={18} />
                )}
              </span>
            </button>
          ))
        ) : (
          <center>{getIfEmpty()}</center>
        )}

        {services?.totalLength > 5 && (
          <center>
            {isAllServices ? (
              <button
                className='normal_btn h-auto py-1'
                onClick={() => setIsAllServices(false)}
              >
                Хураах
              </button>
            ) : (
              <button
                className='normal_btn h-auto py-1'
                onClick={() => setIsAllServices(true)}
              >
                Бүгдийг харах
              </button>
            )}
          </center>
        )}
      </div>
    </BookingLayout>
  );
};

export default Services;
