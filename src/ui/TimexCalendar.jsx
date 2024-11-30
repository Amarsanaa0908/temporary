'use client';

import { useState } from 'react';
import { Calendar } from 'react-multi-date-picker';
import { dateFormats } from '@/lib/constants';
import { ChevronArrow } from '@/utils/icons';
import moment from 'moment';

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

const TimexCalendar = ({ value, disableDays = false, onChange }) => {
  const [visibleToday, setVisibleToday] = useState(false);

  const onChangeHandler = (date) => {
    const _date = date.format(dateFormats.WITHOUT_TIME);
    const today = moment().format(dateFormats.WITHOUT_TIME);

    setVisibleToday(_date !== today);

    onChange(_date);
  };

  return (
    <div>
      <button
        className={[
          'h-auto mx-auto mb-2',
          visibleToday ? 'flex' : 'hidden',
        ].join(' ')}
        onClick={() => onChangeHandler(moment())}
      >
        Өнөөдөр
      </button>

      <Calendar
        className={['only_calendar', disableDays ? 'disable_days' : ''].join(
          ' '
        )}
        headerOrder={['YEAR_MONTH', 'LEFT_BUTTON', 'RIGHT_BUTTON']}
        months={MONTHS}
        weekDays={WEEK_DAYS}
        monthYearSeparator=' '
        format={dateFormats.WITHOUT_TIME}
        value={moment(value).format(dateFormats.WITHOUT_TIME)}
        onMonthChange={onChangeHandler}
        onYearChange={onChangeHandler}
        onChange={onChangeHandler}
        formatYear={(year) => (
          <div className='click_effect w-fit flex bg-primary/75 text-white rounded-full px-2 py-1 hover:opacity-60'>
            {year}
            <ChevronArrow
              styles='stroke-white'
              rotate='down'
            />
          </div>
        )}
        formatMonth={(month) => (
          <div className='click_effect w-fit flex bg-primary/75 text-white rounded-full px-2 py-1 hover:opacity-60'>
            {month}
            <ChevronArrow
              styles='stroke-white'
              rotate='down'
            />
          </div>
        )}
        renderButton={(direction, handleClick) => (
          <button
            className='normal_btn px-1 ml-2'
            onClick={handleClick}
          >
            {direction === 'right' ? (
              <ChevronArrow />
            ) : (
              <ChevronArrow rotate='left' />
            )}
          </button>
        )}
      />
    </div>
  );
};

export default TimexCalendar;
