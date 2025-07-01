'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import moment from 'moment';
import { RiFacebookCircleLine, RiInstagramLine } from 'react-icons/ri';
import { dateFormats } from '@/lib/constants';
import { createUUID, getIfEmpty, weekToMGL } from '@/lib/helper';
import { Photo } from '@/ui';
import {
  BranchIcon,
  CalendarIcon,
  CallingPhoneIcon,
  LocationIcon,
  PersonIcon,
  StarOutline,
} from '@/utils/icons';
import { useBookingContext } from '@/context/BookingContext';
import BaseLayout from '@/layouts/BaseLayout';
import ServiceItems from '@/components/Booking/ServiceItems';

const DOMAIN = process.env.NEXT_PUBLIC_DOMAIN;

const GoogleMapEmbed = ({ lat, lng }) => {
  const src = `https://www.google.com/maps?q=${lat},${lng}&hl=mn&z=16&output=embed`;

  return (
    <iframe
      className='w-full h-56 sm:h-80 xl:h-[412px] rounded-lg border-none'
      title='Google Map'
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
    states: { pageReload },
    setters: { setPageReload },
    fetchers: { fetchInfo, fetchEmployees, fetchTimetable, fetchReviews },
    functions: { getGotoURL },
  } = useBookingContext();

  const [info, setInfo] = useState({});
  const [employees, setEmployees] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [isAllReviews, setIsAllReviews] = useState(false);

  useEffect(() => {
    setPageReload(false);

    fetchInfo(setInfo);
    fetchEmployees(setEmployees);
    fetchTimetable(setTimetable);
  }, []);

  useEffect(() => {
    fetchReviews(setReviews, isAllReviews);
  }, [isAllReviews]);

  const orderOnClick = () => {
    setPageReload(true);
    router.push(getGotoURL('services'));
  };

  const renderBranches = () =>
    info?.branches?.length > 0 ? (
      <div className='border-b pb-2 lg:border-b-0 lg:pb-0'>
        <b>Салбарууд:</b>

        <ul className='flex flex-col gap-1 mt-1'>
          {info.branches.map((branch, idx) => (
            <div
              key={`${branch.slug}__${idx}`}
              className='flex items-center gap-2'
            >
              <BranchIcon size={18} />

              <a
                className='text-nowrap truncate'
                href={`${DOMAIN}/${branch.slug}`}
                target='_blank'
                rel='noreferrer'
              >
                {branch.name}
              </a>
            </div>
          ))}
        </ul>
      </div>
    ) : null;

  const renderInfos = (onBox) => (
    <ul
      className={[
        'w-[calc(100vw-48px)] md:w-[calc(100vw-72px)] lg:w-full flex flex-col gap-2',
        onBox ? 'px-6 py-4' : '',
      ].join(' ')}
    >
      {info?.phoneNumber && (
        <li className='flex items-center gap-2'>
          <CallingPhoneIcon />
          {info.phoneNumber}
        </li>
      )}

      {info?.additionalPhone && (
        <li className='flex items-center gap-2'>
          <CallingPhoneIcon />
          {info.additionalPhone}
        </li>
      )}

      {info?.fbLink && (
        <li className='flex items-center gap-2'>
          <span className='min-w-5'>
            <RiFacebookCircleLine
              size={20}
              color='var(--primary-color)'
            />
          </span>

          <a
            className='text-nowrap truncate'
            href={info.fbLink}
            target='_blank'
            rel='noreferrer'
          >
            {info.fbLink}
          </a>
        </li>
      )}

      {info?.igLink && (
        <li className='flex items-center gap-2'>
          <span className='min-w-5'>
            <RiInstagramLine
              size={20}
              color='var(--primary-color)'
            />
          </span>

          <a
            className='text-nowrap truncate'
            href={info.igLink}
            target='_blank'
            rel='noreferrer'
          >
            {info.igLink}
          </a>
        </li>
      )}

      {info?.address && (
        <li className='flex gap-2'>
          <span className='mt-[4px]'>
            <LocationIcon size={20} />
          </span>
          {info.address}
        </li>
      )}

      {info?.address2 && (
        <li className='flex gap-2'>
          <span className='mt-[4px]'>
            <LocationIcon size={20} />
          </span>
          {info.address2}
        </li>
      )}

      {onBox && timetable?.length > 0 && (
        <li className='flex gap-2'>
          <span className='mt-[4px]'>
            <CalendarIcon
              size={22}
              color='var(--primary-color)'
            />
          </span>

          <ul className='w-full flex flex-col justify-between gap-2'>
            {timetable.map((item) => (
              <li
                key={item.id}
                className='flex justify-between'
              >
                <p>{weekToMGL({ day: item.dayCode })}</p>
                <p>
                  {item.startTime} ~ {item.endTime}
                </p>
              </li>
            ))}
          </ul>
        </li>
      )}
    </ul>
  );

  return (
    <BaseLayout onBooking>
      {pageReload ? (
        <div className='h-screen grid place-content-center'>
          <span className='load_spinner w-8' />
        </div>
      ) : (
        <div className='flex flex-col lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] 2xl:grid-cols-[minmax(0,4fr)_minmax(0,2fr)] gap-8 md:px-4.5 xl:px-48 lg:pt-8 pb-12'>
          <div className='col-span-2 flex flex-col-reverse lg:flex-col gap-4.5 lg:gap-8'>
            <div className='px-4 lg:px-0'>
              <h1>{getIfEmpty(info?.name, true)}</h1>

              <ul className='flex flex-col xs:flex-row font-medium'>
                <li className='flex items-center gap-1 text-sm sm:text-base'>
                  Үнэлгээ <StarOutline color='#F79009' /> 5.0
                </li>

                <li className='hidden xs:block text-xl leading-none mx-4.5'>
                  •
                </li>

                <li className='flex items-center gap-1 text-sm sm:text-base'>
                  Туршлага <PersonIcon color='var(--primary-color)' />
                  {getIfEmpty(info?.name, true) &&
                    ` ${getIfEmpty(info?.operatingYears)} жил`}
                </li>
              </ul>

              <div className='flex lg:hidden flex-col gap-3 mt-3'>
                {info?.introduction && <p>{info.introduction}</p>}

                {renderBranches()}
                {renderInfos()}
              </div>
            </div>

            <Photo
              className='col-span-2 h-64 md:h-72 lg:h-96 rounded-none lg:rounded-md'
              image={info?.cover}
            />
          </div>

          <ul className='flex flex-col gap-8 px-4 pb-12 lg:p-0'>
            <li className='flex flex-col gap-2'>
              <h2>Үйлчилгээнүүд</h2>

              <ServiceItems />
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
              <li className='flex lg:hidden flex-col gap-2'>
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

              <p>{getIfEmpty(info?.address, true)}</p>

              {info?.latitude && info?.longitude && (
                <GoogleMapEmbed
                  lat={info.latitude}
                  lng={info.longitude}
                />
              )}
            </li>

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
                              {review.nickname
                                ? String(review.nickname)
                                    .slice(0, 1)
                                    .toUpperCase()
                                : 'U'}
                            </div>
                          )}

                          <span>
                            <b className='block w-40 sm:w-80 md:w-48 xl:w-80 truncate overflow-hidden text-nowrap leading-none'>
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

                {info?.introduction && <p>{info.introduction}</p>}

                <div className='flex items-center'>
                  <h2 className='mr-2'>5.0</h2>

                  {[...new Array(5)].map((_) => (
                    <StarOutline
                      key={createUUID()}
                      color='#F79009'
                      size={32}
                    />
                  ))}
                </div>

                {renderBranches()}

                <button
                  className='first_btn w-full'
                  onClick={orderOnClick}
                >
                  Захиалах
                </button>
              </div>

              {renderInfos(true)}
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
