'use client';

import { useState } from 'react';
import { Calendar } from 'react-multi-date-picker';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { ChevronArrow } from '@/utils/icons';

const MONTHS = [
  '1-р сар',
  '2-р сар',
  '3-р сар',
  '4-р сар',
  '5-р сар',
  '6-р сар',
  '7-р сар',
  '8-р сар',
  '9-р сар',
  '10-р сар',
  '11-р сар',
  '12-р сар',
];
const WEEK_DAYS = [
  ['Даваа', 'Да'],
  ['Мягмар', 'Мя'],
  ['Лхягва', 'Лх'],
  ['Пүрэв', 'Пү'],
  ['Баасан', 'Ба'],
  ['Бямба', 'Бя'],
  ['Ням', 'Ня'],
];

const TimexCalendar = ({
  value,
  onlyMonth = false,
  disableBeforeDays = false,
  onChange,
}) => {
  const [visibleToday, setVisibleToday] = useState(false);

  const onChangeHandler = (date, todo) => {
    if (todo) {
      const _date = date.format(dateFormats.WITHOUT_TIME);
      const today = moment().format(dateFormats.WITHOUT_TIME);

      setVisibleToday(_date !== today);

      onChange(_date);
    }
  };

  return (
    <div>
      <button
        className={[
          'h-auto mx-auto mb-2',
          visibleToday ? 'flex' : 'hidden',
        ].join(' ')}
        onClick={() => onChangeHandler(moment(), true)}
      >
        Өнөөдөр
      </button>

      <Calendar
        className='only_calendar'
        headerOrder={['YEAR_MONTH', 'LEFT_BUTTON', 'RIGHT_BUTTON']}
        months={MONTHS}
        weekDays={WEEK_DAYS}
        monthYearSeparator=' '
        onlyMonthPicker={onlyMonth}
        format={dateFormats.WITHOUT_TIME}
        minDate={disableBeforeDays && new Date()}
        value={moment(value).format(dateFormats.WITHOUT_TIME)}
        onMonthChange={(date) => onChangeHandler(date, onlyMonth)}
        onYearChange={(date) => onChangeHandler(date, onlyMonth)}
        onChange={(date) => onChangeHandler(date, true)}
        formatYear={(year) => (
          <div className='click_effect w-fit flex bg-primary/75 text-white rounded-full px-2 py-1 hover:opacity-60'>
            {year}
            <span className='mt-[2px]'>
              <ChevronArrow
                styles='stroke-white'
                rotate='down'
              />
            </span>
          </div>
        )}
        formatMonth={(month) => (
          <div className='click_effect w-fit flex bg-primary/75 text-white rounded-full px-2 py-1 hover:opacity-60'>
            {month}
            <span className='mt-[2px]'>
              <ChevronArrow
                styles='stroke-white'
                rotate='down'
              />
            </span>
          </div>
        )}
        renderButton={(direction, handleClick) => (
          <button
            className='normal_btn group rounded-xl px-1 ml-2'
            onClick={handleClick}
          >
            {direction === 'right' ? (
              <ChevronArrow styles='stroke-dark group-hover:stroke-primary' />
            ) : (
              <ChevronArrow
                styles='stroke-dark group-hover:stroke-primary'
                rotate='left'
              />
            )}
          </button>
        )}
      />
    </div>
  );
};

export default TimexCalendar;
