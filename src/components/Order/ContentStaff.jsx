'use client';

import { useState } from 'react';
import moment from 'moment';
import { weekToMGL } from '@/lib/helper';
// import { ChevronArrow } from '@/utils/icons';
import { Calendar, Photo, Select } from '@/ui';
import { useOrderContext } from '@/context/OrderContext';
import AddMemo from '@/components/Modals/Order/AddMemo';
import FilterPopover from './FilterPopover';
import CalendarMode from './CalendarMode';
import TableMode from './TableMode';
import DetailDrawer from '@/components/Modals/Order/DetailDrawer';

const ContentStaff = ({ calendarOnChange, timeFilterOnChange }) => {
  const {
    constants: { timeDayLabel, timeMonthLabel, planbySizeOptions },
    states: { orderID, selectedMonth, timeFilter, planbySize, onCalendar },
    setters: {
      setIsLoading,
      setOrderID,
      // setSelectedMonth,
      setTimeFilter,
      setPlanbySize,
      setOnCalendar,
    },
  } = useOrderContext();

  const [memoType, setMemoType] = useState('');
  const [openMemo, setOpenMemo] = useState(false);

  // const changeDateBy = (amount, unit) => {
  //   const newDate = moment(selectedMonth).add(amount, unit);

  //   setSelectedMonth(newDate);
  //   setIsLoading(true);
  // };

  // const nextDateOnClick = () =>
  //   changeDateBy(1, timeFilter === timeDayLabel ? 'day' : 'month');

  // const prevDateOnClick = () =>
  //   changeDateBy(-1, timeFilter === timeDayLabel ? 'day' : 'month');

  const switchModeOnClick = (mode) => {
    if (mode === 'calendar') {
      setIsLoading(true);
      setOnCalendar(true);
    } else if (mode === 'table') {
      setTimeFilter(timeDayLabel);
      setOnCalendar(false);
    }
  };

  const showMemoModal = (id, type) => {
    setOrderID(id);
    setMemoType(type);

    setOpenMemo(true);
  };

  const closeMemoModal = () => {
    setOrderID('');
    setOpenMemo(false);
  };

  return (
    <>
      <DetailDrawer showMemoModal={showMemoModal} />

      <div className='flex flex-col-reverse xl:flex-row justify-between gap-4.5 px-4.5 my-4.5'>
        <AddMemo
          orderID={orderID}
          type={memoType}
          open={openMemo}
          setIsLoading={setIsLoading}
          onClose={closeMemoModal}
        />

        <Calendar
          label={
            timeFilter === timeMonthLabel
              ? moment(selectedMonth).format('YYYY, M-р сар')
              : moment(selectedMonth).format('M-р сарын D') +
                ` (${weekToMGL({
                  day: moment(selectedMonth).format('dddd'),
                })})`
          }
          value={selectedMonth}
          onlyMonth={timeFilter === timeMonthLabel}
          labelWidth={timeFilter === timeMonthLabel && 142}
          onChange={calendarOnChange}
        />

        <div className='flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-4.5'>
          <span className='flex gap-3'>
            {onCalendar && (
              <Select
                options={[
                  {
                    label: 'Өдрөөр',
                    value: timeDayLabel,
                  },
                  {
                    label: 'Сараар',
                    value: timeMonthLabel,
                  },
                ]}
                value={timeFilter}
                onChange={(sel) => timeFilterOnChange(sel.value)}
              />
            )}

            {onCalendar && timeFilter === timeDayLabel && (
              <Select
                options={planbySizeOptions}
                value={planbySize}
                onChange={(sel) => setPlanbySize(sel.value)}
              />
            )}
          </span>

          <div className='flex justify-between gap-4.5'>
            <span className='flex gap-2'>
              <button
                className={[
                  'normal_btn min-w-8 px-1',
                  onCalendar ? 'outline-primary/60' : '',
                ].join(' ')}
                onClick={() => switchModeOnClick('calendar')}
              >
                <Photo
                  className='w-5 h-5'
                  image='/images/grid_outline.svg'
                  noIMG_URL
                />
              </button>

              <button
                className={[
                  'normal_btn min-w-8 px-1',
                  onCalendar ? '' : 'outline-primary/60',
                ].join(' ')}
                onClick={() => switchModeOnClick('table')}
              >
                <Photo
                  className='w-5 h-5'
                  image='/images/list_outline.svg'
                  noIMG_URL
                />
              </button>
            </span>

            <FilterPopover hideService={timeFilter === timeMonthLabel} />
          </div>
        </div>
      </div>

      {onCalendar ? (
        <CalendarMode showMemoModal={showMemoModal} />
      ) : (
        <div className='px-4.5 pb-4.5'>
          <TableMode showMemoModal={showMemoModal} />
        </div>
      )}
    </>
  );
};

export default ContentStaff;
