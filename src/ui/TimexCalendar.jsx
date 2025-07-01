'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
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
  ['Ням', 'Ня'],
  ['Даваа', 'Да'],
  ['Мягмар', 'Мя'],
  ['Лхягва', 'Лх'],
  ['Пүрэв', 'Пү'],
  ['Баасан', 'Ба'],
  ['Бямба', 'Бя'],
];

const TimexCalendar = ({
  value,
  labelFormat = dateFormats.WITHOUT_TIME,
  minDate = null,
  placement = '',
  labelWidth,
  labelRound = 12,
  btnsSpaceBetween = 12,
  onlyMonth = false,
  hideBorder = false,
  hideNextPrev = false,
  onChange,
  nowOnClick,
}) => {
  const containerRef = useRef(null);

  const [openCalendar, setOpenCalendar] = useState(false);
  const [visibleToday, setVisibleToday] = useState(false);

  const hangleClickOutside = useCallback((e) => {
    if (containerRef.current && !containerRef.current.contains(e.target)) {
      setOpenCalendar(false);
    } else {
    }
  }, []);

  useEffect(() => {
    document.addEventListener('click', hangleClickOutside);
  }, [hangleClickOutside]);

  useEffect(() => {
    const today = moment().format(dateFormats.WITHOUT_TIME);

    setVisibleToday(value !== today);
  }, [value]);

  const onChangeHandler = (date, todo) => {
    if (todo) {
      const _date = date.format(dateFormats.WITHOUT_TIME);
      const today = moment().format(dateFormats.WITHOUT_TIME);

      setVisibleToday(_date !== today);
      onChange(_date);

      setOpenCalendar(false);
    }
  };

  const nextPrevOnClick = (amount) => {
    const newDate = moment(value).add(amount, 'day');
    onChange(newDate);
  };

  const gotoNowOnClick = () => {
    onChangeHandler(moment(), true);

    nowOnClick && nowOnClick();
  };

  return (
    <div
      ref={containerRef}
      className='relative z-[11] flex'
      style={{ gap: btnsSpaceBetween }}
    >
      {hideNextPrev || (
        <button
          className={[
            'h-auto group rounded-xl',
            hideBorder ? 'text_btn' : 'normal_btn p-1',
          ].join(' ')}
          disabled={
            minDate &&
            moment().format(dateFormats.WITHOUT_TIME) ===
              moment(value).format(dateFormats.WITHOUT_TIME)
          }
          onClick={() => nextPrevOnClick(-1)}
        >
          <ChevronArrow
            styles='stroke-dark group-hover:stroke-primary'
            rotate='left'
            size={22}
          />
        </button>
      )}

      <button
        className={[
          'w-52 h-auto text-dark',
          hideBorder ? 'text_btn' : 'normal_btn py-1',
        ].join(' ')}
        style={{ width: labelWidth, borderRadius: labelRound }}
        onClick={() => setOpenCalendar(true)}
      >
        {moment(value ?? new Date()).format(labelFormat)}
      </button>

      {hideNextPrev || (
        <button
          className={[
            'h-auto group rounded-xl',
            hideBorder ? 'text_btn' : 'normal_btn p-1',
          ].join(' ')}
          onClick={() => nextPrevOnClick(1)}
        >
          <ChevronArrow
            styles='stroke-dark group-hover:stroke-primary'
            size={22}
          />
        </button>
      )}
      <div
        className={[
          'absolute bg-white rounded-lg shadow-tooltip p-4 pb-1',
          hideBorder ? 'top-[26px]' : 'top-[42px]',
          placement ? '' : 'left-1/2  -translate-x-1/2',
          placement === 'right' ? 'right-0' : '',
          placement === 'left' ? 'left-0' : '',
          openCalendar ? '' : 'hidden',
        ].join(' ')}
      >
        <button
          className={[
            'h-auto mx-auto mb-2',
            visibleToday ? 'flex' : 'hidden',
          ].join(' ')}
          onClick={gotoNowOnClick}
        >
          Одоогийн
        </button>

        <span>
          <Calendar
            className='only_calendar'
            headerOrder={['YEAR_MONTH', 'LEFT_BUTTON', 'RIGHT_BUTTON']}
            months={MONTHS}
            weekDays={WEEK_DAYS}
            weekStartDayIndex={1}
            monthYearSeparator=' '
            onlyMonthPicker={onlyMonth}
            format={dateFormats.WITHOUT_TIME}
            minDate={minDate}
            value={moment(value).format(dateFormats.WITHOUT_TIME)}
            onChange={(date) => onChangeHandler(date, true)}
            mapDays={({ date }) => {
              const isWeekend = [0, 6].includes(date.weekDay.index);

              return isWeekend && { className: 'weekend-day' };
            }}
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
                className='normal_btn group rounded-xl px-[6px] ml-3'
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
        </span>
      </div>
    </div>
  );
};

export default TimexCalendar;
