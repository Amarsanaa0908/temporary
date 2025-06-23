'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import moment from 'moment';
import { RiFacebookCircleLine, RiInstagramLine } from 'react-icons/ri';
import { dateFormats } from '@/lib/constants';
import {
  createUUID,
  formatAmount,
  formatMinutesToTime,
  getIfEmpty,
  weekToMGL,
} from '@/lib/helper';
import { useHorizontalScrolling } from '@/lib/hook/horizontalScrolling';
import { Photo } from '@/ui';
import {
  CallingPhoneIcon,
  ChevronArrow,
  LocationIcon,
  PersonIcon,
  StarOutline,
} from '@/utils/icons';
import { useBookingContext } from '@/context/BookingContext';
import BaseLayout from '@/layouts/BaseLayout';

const GoogleMapEmbed = ({ lat, lng, zoom = 14 }) => {
  const src = `https://www.google.com/maps?q=${lat},${lng}&hl=mn&z=${zoom}&output=embed`;

  return (
    <iframe
      title='Google Map'
      width='100%'
      height='400'
      style={{ border: 0 }}
      loading='lazy'
      allowFullScreen
      src={src}
    />
  );
};

const Booking = () => {
  const router = useRouter();

  const {
    APP_TEXT,
    states: { pageReload, chosenSerType },
    setters: { setPageReload, setChosenSerType, setChosenServices },
    fetchers: {
      fetchInfo,
      fetchServiceTypes,
      fetchServices,
      fetchEmployees,
      fetchTimetable,
      fetchReviews,
    },
    functions: { getGotoURL },
  } = useBookingContext();

  const { wrapperRef, canScrollLeft, canScrollRight, scrollHandler } =
    useHorizontalScrolling({ pageReload });

  const [info, setInfo] = useState({});
  const [serviceTypes, setServiceTypes] = useState([]);
  const [services, setServices] = useState({ data: [], totalLength: 0 });
  const [employees, setEmployees] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [isAllServices, setIsAllServices] = useState(false);
  const [isAllReviews, setIsAllReviews] = useState(false);

  useEffect(() => {
    setPageReload(false);

    fetchInfo(setInfo);
    fetchServiceTypes(setServiceTypes);
    fetchEmployees(setEmployees);
    fetchTimetable(setTimetable);
  }, []);

  useEffect(() => {
    fetchServices(setServices, isAllServices);
  }, [chosenSerType, isAllServices]);

  useEffect(() => {
    fetchReviews(setReviews, isAllReviews);
  }, [isAllReviews]);

  const orderOnClick = (service) => {
    service?.id && setChosenServices([service]);

    setPageReload(true);
    router.push(getGotoURL('services'));
  };

  return (
    <BaseLayout onBooking>
      {pageReload ? (
        <div className='h-screen grid place-content-center'>
          <span className='load_spinner w-8' />
        </div>
      ) : (
        <div className='flex flex-col lg:grid lg:grid-cols-[minmax(0,4fr)_2fr] gap-8 lg:px-4 lg:pt-8 pb-12'>
          <div className='col-span-2 flex flex-col-reverse lg:flex-col gap-4.5 lg:gap-8'>
            <div className='px-4 lg:px-0'>
              <h1>{getIfEmpty(info?.name, true)}</h1>

              <ul className='flex font-medium'>
                <li className='flex items-center gap-1'>
                  Үнэлгээ <StarOutline color='#F79009' /> 5.0
                </li>

                <li className='text-xl leading-none mx-4.5'>•</li>

                <li className='flex items-center gap-1'>
                  Туршлага <PersonIcon color='var(--primary-color)' />
                  {getIfEmpty(info?.name, true) &&
                    ` ${getIfEmpty(info?.operatingYears)} жил`}
                </li>
              </ul>

              <div className='flex lg:hidden flex-col gap-3 mt-3'>
                <p>{info.introduction}</p>

                {((info.introduction &&
                  info.phoneNumber1 &&
                  info.fb &&
                  info.ig &&
                  info.address1) ||
                  info.phoneNumber2 ||
                  info.address2) && (
                  <ul className='flex flex-col gap-2'>
                    <li className='flex items-center gap-2'>
                      <CallingPhoneIcon />
                      {info.phoneNumber1}
                    </li>

                    {info.phoneNumber2 && (
                      <li className='flex items-center gap-2'>
                        <CallingPhoneIcon />
                        {info.phoneNumber2}
                      </li>
                    )}

                    <li className='flex items-center gap-2'>
                      <RiFacebookCircleLine
                        size={20}
                        color='var(--primary-color)'
                      />
                      {info.fb}
                    </li>
                    <li className='flex items-center gap-2'>
                      <RiInstagramLine
                        size={20}
                        color='var(--primary-color)'
                      />
                      {info.ig}
                    </li>
                    <li className='flex gap-2'>
                      <span className='mt-[4px]'>
                        <LocationIcon size={20} />
                      </span>
                      {info.address1}
                    </li>

                    {info?.address2 && (
                      <li className='flex gap-2'>
                        <span className='mt-[4px]'>
                          <LocationIcon size={20} />
                        </span>
                        {info.address2}
                      </li>
                    )}
                  </ul>
                )}
              </div>
            </div>

            <Photo
              className='col-span-2 h-80 rounded-none lg:rounded-md'
              image={info?.cover}
            />
          </div>

          <ul className='flex flex-col gap-8 px-4 pb-12 lg:p-0'>
            <li className='flex flex-col gap-2'>
              <h2>Үйлчилгээнүүд</h2>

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
                        setChosenSerType(
                          chosenSerType === type.code ? '' : type.code
                        )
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

              <ul className='flex flex-col gap-4.5'>
                {services?.data?.length > 0 ? (
                  services.data.map((service) => (
                    <li
                      key={service.id}
                      className='flex justify-between items-center border rounded-2xl px-6 py-4'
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

                      <button
                        className='normal_btn h-7 text-dark rounded-full'
                        onClick={() => orderOnClick(service)}
                      >
                        Захиалах
                      </button>
                    </li>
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
              </ul>
            </li>

            {employees?.length > 0 && (
              <li className='flex flex-col gap-2'>
                <h2>Ажилтнууд</h2>

                <ul className='flex justify-center sm:justify-start flex-wrap gap-16'>
                  {employees.map((employee) => (
                    <li
                      key={employee.id}
                      className='w-32 flex flex-col items-center gap-4 text-center'
                    >
                      <figure className='relative w-24 h-24'>
                        <Photo
                          className='min-w-24 min-h-24 w-24 h-24'
                          image={employee.profileImg}
                          avatar
                        />

                        <figcaption className='absolute -bottom-4 right-1/2 translate-x-1/2 flex items-center bg-white text-sm border rounded-full px-1'>
                          <b>{Number(employee.avg).toFixed(1)}</b>

                          <StarOutline
                            color='#F79009'
                            size={16}
                          />
                        </figcaption>
                      </figure>

                      <div>
                        <b>{employee.employeeNickname}</b>
                        <p className='text-sm text-gray-500'>
                          {employee.profession}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </li>
            )}

            {timetable?.length > 0 && (
              <li className='flex flex-col gap-2'>
                <h2>Цагийн хуваарь</h2>

                <ul className='sm:w-96'>
                  {timetable.map((item) => (
                    <li
                      key={item.id}
                      className='flex justify-between'
                    >
                      <p>{weekToMGL({ day: item.dayCode })}</p>
                      <b className='font-medium'>
                        {item.startTime} ~ {item.endTime}
                      </b>
                    </li>
                  ))}
                </ul>
              </li>
            )}

            <li className='flex flex-col gap-2'>
              <h2>Байршил</h2>

              <p>{getIfEmpty(info?.address1, true)}</p>

              {info?.latitude && info?.longitude && (
                <GoogleMapEmbed
                  lat={info.latitude}
                  lng={info.longitude}
                />
              )}
            </li>

            <button
              className='lg:hidden first_btn w-full'
              onClick={orderOnClick}
            >
              Захиалах
            </button>

            {reviews?.data?.length > 0 && (
              <li className='flex flex-col gap-2'>
                <h2>Сэтгэгдэл</h2>

                <ul className='grid md:grid-cols-2 gap-x-4.5 gap-y-8 mb-2'>
                  {reviews.data.map((review) => (
                    <li
                      key={review.id}
                      className='border rounded-lg p-4'
                    >
                      <div className='flex flex-col gap-1 mb-2'>
                        <div className='flex items-center gap-2'>
                          {review.profileImg ? (
                            <Photo
                              className='min-w-16 w-16 h-16 rounded'
                              image={review.profileImg}
                              rounded
                            />
                          ) : (
                            <div className='min-w-16 w-16 h-16 grid place-content-center bg-gray-200 font-semibold rounded-full'>
                              {String(review.nickname)
                                .slice(0, 1)
                                .toUpperCase()}
                            </div>
                          )}

                          <span>
                            <b className='block w-56 sm:w-80 md:w-48 xl:w-80 truncate overflow-hidden text-nowrap leading-none'>
                              {review.nickname}
                            </b>
                            <p className='text-gray-500 text-sm'>
                              {moment(review.createdAt).format(
                                dateFormats.WITH_TIME
                              )}
                            </p>
                          </span>
                        </div>

                        <div className='flex'>
                          {[...new Array(review.rate)].map((_) => (
                            <StarOutline
                              key={createUUID()}
                              color='#F79009'
                            />
                          ))}
                        </div>
                      </div>

                      <p>{review.comment}</p>
                    </li>
                  ))}
                </ul>

                {reviews?.totalLength > 6 && (
                  <center>
                    {isAllReviews ? (
                      <button
                        className='normal_btn h-auto py-1'
                        onClick={() => setIsAllReviews(false)}
                      >
                        Хураах
                      </button>
                    ) : (
                      <button
                        className='normal_btn h-auto py-1'
                        onClick={() => setIsAllReviews(true)}
                      >
                        Бүгдийг харах
                      </button>
                    )}
                  </center>
                )}
              </li>
            )}
          </ul>

          <div className='sticky top-20 h-fit hidden lg:flex flex-col gap-6'>
            <div className='flex flex-col bg-white border shadow-md rounded-2xl'>
              <div className='flex flex-col gap-4.5 border-b px-6 py-4'>
                <div className='flex items-center gap-4.5'>
                  <Photo
                    className='min-w-20 min-h-20 w-20 h-20 rounded'
                    image={info?.profile}
                    rounded
                  />

                  <h2 className='leading-none'>
                    {getIfEmpty(info?.name, true)}
                  </h2>
                </div>

                <p>{info.introduction}</p>

                <div className='flex items-center gap-1'>
                  <h2 className='mr-1'>4.9</h2>

                  {[...new Array(4)].map((_) => (
                    <StarOutline
                      key={createUUID()}
                      color='#F79009'
                      size={32}
                    />
                  ))}
                </div>

                <button
                  className='first_btn w-full'
                  onClick={orderOnClick}
                >
                  Захиалах
                </button>
              </div>

              {((info.introduction &&
                info.phoneNumber1 &&
                info.fb &&
                info.ig &&
                info.address1) ||
                info.phoneNumber2 ||
                info.address2) && (
                <ul className='flex flex-col gap-2 px-6 py-4'>
                  <li className='flex items-center gap-2'>
                    <CallingPhoneIcon />
                    {info.phoneNumber1}
                  </li>

                  {info.phoneNumber2 && (
                    <li className='flex items-center gap-2'>
                      <CallingPhoneIcon />
                      {info.phoneNumber2}
                    </li>
                  )}

                  <li className='flex items-center gap-2'>
                    <RiFacebookCircleLine
                      size={20}
                      color='var(--primary-color)'
                    />
                    {info.fb}
                  </li>
                  <li className='flex items-center gap-2'>
                    <RiInstagramLine
                      size={20}
                      color='var(--primary-color)'
                    />
                    {info.ig}
                  </li>
                  <li className='flex gap-2'>
                    <span className='mt-[4px]'>
                      <LocationIcon size={20} />
                    </span>
                    {info.address1}
                  </li>

                  {info?.address2 && (
                    <li className='flex gap-2'>
                      <span className='mt-[4px]'>
                        <LocationIcon size={20} />
                      </span>
                      {info.address2}
                    </li>
                  )}
                </ul>
              )}
            </div>

            <div className='flex flex-col items-center'>
              <Photo
                className='w-[92px] h-[92px]'
                image='/images/app_qr_code.png'
                noIMG_URL
              />

              <b className='w-48 font-medium text-center'>{APP_TEXT}</b>
            </div>
          </div>
        </div>
      )}

      <div className='fixed bottom-0 right-0 left-0 lg:hidden flex flex-col items-center gap-1 bg-white text-center shadow-top_md rounded-t-2xl p-3 pb-2'>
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
    </BaseLayout>
  );
};

export default Booking;
