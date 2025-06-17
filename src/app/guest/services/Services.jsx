'use client';

import { useEffect } from 'react';
import { FiCheck, FiPlus } from 'react-icons/fi';
import { formatAmount } from '@/lib/helper';
import { useHorizontalScrolling } from '@/lib/hook/horizontalScrolling';
import { ChevronArrow } from '@/utils/icons';
import { useGuestContext } from '@/context/GuestContext';
import GuestLayout from '@/layouts/GuestLayout';

const Services = ({ title }) => {
  const {
    pageReload,
    serviceTypes,
    services,
    chosenSerType,
    chosenServices,
    setChosenServices,
    setChosenSerType,
  } = useGuestContext();

  const { wrapperRef, canScrollLeft, canScrollRight, scrollHandler } =
    useHorizontalScrolling({ pageReload });

  useEffect(() => {}, []);

  const chooseServiceHandler = (service) => {
    if (chosenServices.includes(service)) {
      setChosenServices((prev) => prev.filter((ser) => ser.id !== service.id));
    } else {
      setChosenServices((prev) => [...prev, service]);
    }
  };

  return (
    <GuestLayout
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
              key={type.id}
              className={[
                'normal_btn !shadow-none h-auto rounded-full py-1 m-1',
                chosenSerType === type.id
                  ? '!bg-dark !text-white'
                  : 'bg-gray-200 text-dark',
              ].join(' ')}
              disabled={chosenSerType === type.id}
              onClick={() => setChosenSerType(type)}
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
        {services.map((service) => (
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
              <p className='text-gray-500 text-sm'>{service.time} мин</p>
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
        ))}
      </div>
    </GuestLayout>
  );
};

export default Services;
