'use client';

import { useEffect, useState } from 'react';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { createUUID, weekToMGL } from '@/lib/helper';
import { Calendar, Photo, Select } from '@/ui';
import { ChevronArrow } from '@/utils/icons';
import { apiList, callPost } from '@/axios/api';
import { useBookingContext } from '@/context/BookingContext';
import BookingLayout from '@/layouts/BookingLayout';

const Employees = () => {
  const {
    states: { chosenServices, chosenEmployee, chosenDate, chosenTime },
    setters: { setChosenEmployee, setChosenDate, setChosenTime },
    fetchers: { fetchEmployees },
  } = useBookingContext();

  const [isLoading, setIsLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [times, setTimes] = useState([]);
  const [dateNoTime, setNoTimeDate] = useState();
  const [days, setDays] = useState([]);

  useEffect(() => {
    setIsLoading(true);

    fetchEmployees(setEmployees);

    const REQ = {
      employeeId: chosenEmployee.id,
      serviceIds:
        chosenServices?.length > 0
          ? chosenServices.map((service) => service.id)
          : [],
      startDate: chosenDate ?? moment().format(dateFormats.WITHOUT_TIME),
    };

    callPost(`${apiList.guest}/time`, REQ, true)
      .then((res) => {
        if (res?.status) {
          setTimes(res.data.times);
        }
      })
      .finally(() => setIsLoading(false));
  }, [chosenEmployee, chosenServices, chosenDate]);

  useEffect(() => {
    const getDayItem = (date) => ({
      day: moment(date).format('DD'),
      dayCode: weekToMGL({
        day: moment(new Date(date)).format('dddd'),
        isShort: true,
      }),
    });

    const startDate = moment(dateNoTime);

    const dateArr = Array.from({ length: 7 }, (_, idx) =>
      startDate.clone().add(idx, 'days').format(dateFormats.WITHOUT_TIME)
    );

    setDays(dateArr.map((date) => getDayItem(date)));
  }, [dateNoTime]);

  const getEmployeeOptions = () => {
    return employees?.length > 0
      ? employees.map((item) => ({
          ...item,
          value: item.id,
          label: (
            <div className='flex items-center gap-2'>
              <Photo
                className='w-6 h-6'
                image={item.profileImg}
                avatar
              />

              {item.employeeNickname}
            </div>
          ),
        }))
      : [];
  };

  const employeeOnChange = (sel) => {
    setChosenEmployee(sel);
    setChosenTime();
  };

  const changeDateBy = (amount) => {
    const newDate = moment(chosenDate).add(amount, 'day');
    const formated = moment(newDate).format(dateFormats.WITHOUT_TIME);

    setChosenDate(formated);
    setNoTimeDate(formated);
    setChosenTime();
  };

  const calendarOnChange = (date) => {
    setChosenDate(moment(date).format(dateFormats.WITHOUT_TIME));
    setNoTimeDate(date);
    setChosenTime();
  };

  const chosenDayChecker = (day) => {
    if (chosenDate) {
      return parseInt(day) === moment(chosenDate).date();
    } else {
      return parseInt(day) === moment(dateNoTime).date();
    }
  };

  const dayOnChange = (day) => {
    setChosenDate(moment(dateNoTime).format(`YYYY-MM-${day}`));
    setChosenTime();
  };

  const timeOnChange = (time) => {
    setChosenTime(time);
    chosenDate || setChosenDate(moment().format(dateFormats.WITHOUT_TIME));
  };

  return (
    <BookingLayout
      title='Цаг сонгох'
      nextPage='confirm'
    >
      <div className='w-fit'>
        <Select
          placeholder='Ажилтан сонгох'
          value={chosenEmployee.id}
          options={getEmployeeOptions()}
          onChange={employeeOnChange}
        />
      </div>

      <div className='flex justify-between items-center'>
        <Calendar
          label={
            <b className='font-medium'>
              {moment(dateNoTime).format(dateFormats.WITHOUT_TIME)}
            </b>
          }
          value={dateNoTime}
          labelWidth='auto'
          placement='left'
          hideBorder
          hideNextPrev
          onChange={calendarOnChange}
        />

        <span className='flex items-center gap-2'>
          <button
            className='text_btn'
            onClick={() => changeDateBy(-1)}
          >
            <ChevronArrow
              styles='stroke-dark hover:stroke-primary'
              rotate='left'
              size={24}
            />
          </button>

          <button
            className='text_btn'
            onClick={() => changeDateBy(1)}
          >
            <ChevronArrow
              styles='stroke-dark hover:stroke-primary'
              size={24}
            />
          </button>
        </span>
      </div>

      <div className='w-[calc(100vw-36px)] sm:w-auto flex justify-between gap-1 mb-4.5'>
        {days?.map((day) => (
          <button
            key={createUUID()}
            className='text_btn w-fit h-fit flex-col gap-1 text-dark p-0'
            onClick={() => dayOnChange(day.day)}
          >
            <div
              className={[
                'w-8 sm:w-16 h-8 sm:h-16 relative flex flex-col justify-center items-center border rounded-full',
                chosenDayChecker(day.day) ? 'bg-primary text-white' : '',
                chosenDayChecker(day.day) ? 'border-primary' : '',
              ].join(' ')}
            >
              {day.day}
            </div>

            <b className='font-medium'>{day.dayCode}</b>
          </button>
        ))}
      </div>

      {isLoading ? (
        <span className='load_spinner w-6 mx-auto' />
      ) : (
        <>
          {times?.length > 0 ? (
            <div className='grid grid-cols-4 gap-4 lg:gap-8'>
              {times.map((time) => (
                <button
                  key={createUUID()}
                  className={[
                    'normal_btn w-full lg:py-6',
                    chosenTime === time ? 'bg-primary text-white' : '',
                  ].join(' ')}
                  onClick={() => timeOnChange(time)}
                >
                  {time}
                </button>
              ))}
            </div>
          ) : (
            <div className='flex flex-col justify-center items-center gap-2'>
              <Photo
                className='w-16 h-16'
                image={chosenEmployee.profileImg}
                avatar
              />

              <div className='w-min text-center'>
                <b className='text-nowrap'>Энэ өдөр цаг дууссан байна</b>
                <p className='text-gray-500 text-sm leading-tight mt-1'>
                  Та дараагийн боломжит өдөр цаг захиалах боломжтой
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </BookingLayout>
  );
};

export default Employees;
