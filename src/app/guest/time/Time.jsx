'use client';

import { useEffect, useState } from 'react';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { createUUID, weekToMGL } from '@/lib/helper';
import { Calendar, Select } from '@/ui';
import { ChevronArrow } from '@/utils/icons';
import { useGuestContext } from '@/context/GuestContext';
import GuestLayout from '@/layouts/GuestLayout';

const Employees = ({ title }) => {
  const { chosenTime, chosenDate, setChosenTime, setChosenDate } =
    useGuestContext();

  const [employees, setEmployees] = useState([
    { label: 'Employee 1', value: 'employee_1' },
    { label: 'Employee 2', value: 'employee_2' },
    { label: 'Employee 3', value: 'employee_3' },
    { label: 'Employee 4', value: 'employee_4' },
    { label: 'Employee 5', value: 'employee_5' },
  ]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [days, setDays] = useState([]);
  const [selectedDay, setSelectedDay] = useState('');

  useEffect(() => {
    const getDayItem = (day) => {
      const date = moment(chosenDate).format(`YYYY-MM-${day}`);

      return {
        day,
        dayCode: weekToMGL({
          day: moment(new Date(date)).format('dddd'),
          isShort: true,
        }),
      };
    };

    const startDate = moment(chosenDate);

    const daysArr = Array.from({ length: 7 }, (_, idx) =>
      startDate.clone().add(idx, 'days').format('DD')
    );

    setDays(daysArr.map((day) => getDayItem(day)));
  }, [chosenDate]);

  const changeDateBy = (amount, unit) => {
    const newDate = moment(chosenDate).add(amount, unit);

    setChosenDate(newDate);
  };

  return (
    <GuestLayout
      title={title}
      nextPage='confirm'
    >
      <div className='w-fit'>
        <Select
          placeholder='Ажилтан сонгох'
          value={selectedEmployee}
          options={employees}
          onChange={(sel) => setSelectedEmployee(sel.value)}
        />
      </div>

      <div className='flex justify-between items-center'>
        <Calendar
          label={
            <b className='font-medium'>
              {moment(chosenDate).format(dateFormats.WITHOUT_TIME)}
            </b>
          }
          value={chosenDate}
          labelWidth='auto'
          leftPlacement
          hideBorder
          onChange={setChosenDate}
        />

        <span className='flex items-center gap-2'>
          <button
            className='text_btn'
            onClick={() => changeDateBy(-1, 'day')}
          >
            <ChevronArrow
              styles='stroke-dark hover:stroke-primary'
              rotate='left'
              size={24}
            />
          </button>

          <button
            className='text_btn'
            onClick={() => changeDateBy(1, 'day')}
          >
            <ChevronArrow
              styles='stroke-dark hover:stroke-primary'
              size={24}
            />
          </button>
        </span>
      </div>

      <div className='w-[calc(100vw-36px)] sm:w-auto overflow-x-scroll flex justify-between gap-1 mb-4.5'>
        {days?.map((day) => (
          <button
            key={createUUID()}
            className='text_btn w-fit h-fit flex-col gap-1 text-dark'
            onClick={() => setSelectedDay(day.day)}
          >
            <div
              className={[
                'w-10 sm:w-16 h-10 sm:h-16 grid place-items-center border rounded-full',
                parseInt(day.day) === moment(chosenDate).date()
                  ? 'bg-primary text-white'
                  : '',
                selectedDay === day.day ? 'border-primary' : '',
              ].join(' ')}
            >
              {day.day}
            </div>

            <b className='font-medium'>{day.dayCode}</b>
          </button>
        ))}
      </div>

      <div className='grid grid-cols-4 gap-4 lg:gap-8'>
        {[...new Array(12)].map((_, idx) => (
          <button
            key={createUUID()}
            className={[
              'normal_btn w-full lg:py-6',
              chosenTime === idx ? 'bg-primary text-white' : '',
            ].join(' ')}
            onClick={() => setChosenTime(idx)}
          >
            {String(selectedDay ? selectedDay : idx).padStart(2, '0')}:
            {String(idx).padStart(2, '0')}
          </button>
        ))}
      </div>

      {/* <div className='flex flex-col justify-center items-center gap-2'>
        <Photo
          className='w-12 h-12 rounded'
          image='/logos/logo_17.jpg'
          noIMG_URL
        />

        <div className='w-min text-center'>
          <b className='text-nowrap'>Энэ өдөр цаг дууссан байна</b>
          <p className='text-gray-500 text-sm leading-tight mt-1'>
            Та дараагийн боломжит өдөр цаг захиалах боломжтой
          </p>
        </div>
      </div> */}
    </GuestLayout>
  );
};

export default Employees;
