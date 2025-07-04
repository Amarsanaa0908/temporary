'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiCheck, FiPlus } from 'react-icons/fi';
import { formatAmount, formatMinutesToTime } from '@/lib/helper';
import { useHorizontalScrolling } from '@/lib/hook/horizontalScrolling';
import { ChevronArrow } from '@/utils/icons';
import { useBookingContext } from '@/context/BookingContext';

const ServiceItems = ({ onOrder = false }) => {
  const router = useRouter();

  const {
    states: { pageReload, chosenSerType, chosenServices },
    setters: { setPageReload, setChosenSerType, setChosenServices },
    fetchers: { fetchServiceTypes, fetchServices },
    functions: { getGotoURL },
  } = useBookingContext();

  const { wrapperRef, canScrollLeft, canScrollRight, scrollHandler } =
    useHorizontalScrolling({ pageReload });

  const [serviceTypes, setServiceTypes] = useState([]);
  const [services, setServices] = useState({ data: [], totalLength: 0 });
  const [isAllServices, setIsAllServices] = useState(false);

  useEffect(() => {
    fetchServiceTypes(setServiceTypes);
  }, []);

  useEffect(() => {
    fetchServices(setServices, isAllServices, onOrder);
  }, [chosenSerType, isAllServices, onOrder]);

  const orderOnClick = (service) => {
    setChosenServices([service]);

    setPageReload(true);
    router.push(getGotoURL('employees'));
  };

  const chooseServiceHandler = (service) => {
    if (chosenServices.some((ser) => ser.id === service.id)) {
      setChosenServices((prev) => prev.filter((ser) => ser.id !== service.id));
    } else {
      setChosenServices((prev) => [...prev, service]);
    }
  };

  const renderServices = () => {
    if (services?.data?.length <= 0) {
      return <p className='text-gray-500'>Үйлчилгээ олдсонгүй</p>;
    }

    if (onOrder) {
      return services.data.map((service) => (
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

            <span className='flex w-fit text-right mt-2'>
              {service.comparePrice > 0 && (
                <span className='flex gap-1 mr-1'>
                  <p className='text-gray-500 line-through'>
                    {formatAmount(service.price).formatted}
                  </p>
                  /
                </span>
              )}

              <b
                className={[
                  'font-medium',
                  service.comparePrice > 0 ? 'text-primary' : '',
                ].join(' ')}
              >
                {formatAmount(service.usageAmount).formatted}
              </b>
            </span>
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
      ));
    }

    if (!onOrder) {
      return services.data.map((service) => (
        <div
          key={service.id}
          className='flex justify-between items-center border rounded-2xl px-6 py-4'
        >
          <span>
            <b className='font-medium'>{service.name}</b>
            <p className='text-gray-500 text-sm'>
              {formatMinutesToTime(service.duration)}
            </p>

            <span className='flex w-fit text-right mt-2'>
              {service.comparePrice > 0 && (
                <span className='flex gap-1 mr-1'>
                  <p className='text-gray-500 line-through'>
                    {formatAmount(service.price).formatted}
                  </p>
                  /
                </span>
              )}

              <b
                className={[
                  'font-medium',
                  service.comparePrice > 0 ? 'text-primary' : '',
                ].join(' ')}
              >
                {formatAmount(service.usageAmount).formatted}
              </b>
            </span>
          </span>

          <button
            className='normal_btn h-7 text-dark rounded-full'
            onClick={() => orderOnClick(service)}
          >
            Захиалах
          </button>
        </div>
      ));
    }
  };

  return (
    <div className='flex flex-col gap-2'>
      <div className='w-[calc(100vw-42px)] sm:w-[calc(100vw-84px)] lg:w-full relative mb-1'>
        <div
          ref={wrapperRef}
          className='overflow-hidden flex gap-3 text-sm text-nowrap'
        >
          {serviceTypes.map((type) => (
            <button
              key={type.subCategoryCode}
              className={[
                'normal_btn !shadow-none h-auto rounded-full py-1 m-1',
                chosenSerType === type.subCategoryCode
                  ? '!bg-dark !text-white'
                  : 'bg-gray-200 text-dark',
              ].join(' ')}
              onClick={() =>
                setChosenSerType(chosenSerType === type.subCategoryCode ? '' : type.subCategoryCode)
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
        {renderServices()}

        {services?.totalLength > 5 && (
          <center>
            {isAllServices ? (
              <button
                className='normal_btn h-auto px-4 py-[2px]'
                onClick={() => setIsAllServices(false)}
              >
                Хураах
              </button>
            ) : (
              <button
                className='normal_btn h-auto py-[2px]'
                onClick={() => setIsAllServices(true)}
              >
                Бүгдийг харах
              </button>
            )}
          </center>
        )}
      </div>
    </div>
  );
};

export default ServiceItems;
