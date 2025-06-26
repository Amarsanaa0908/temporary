'use client';

import { useCallback, useEffect, useState } from 'react';
import moment from 'moment';
import { generatePlanbyWeeks } from '@/lib/helper';
import { Calendar, Select } from '@/ui';
import { useOrderContext } from '@/context/OrderContext';
import AddCeoMeet from '../Modals/Order/ActionDrawer/AddCeoMeet';
import CalendarMode from '@/components/Order/CalendarMode';
import FilterPopover from '@/components/Order/FilterPopover';
import CeoDetailDrawer from '@/components/Modals/Order/CeoDetailDrawer';

const ContentCeo = ({
  openMeetAdd,
  setOpenAddMeet,
  calendarOnChange,
  timeFilterOnChange,
}) => {
  const {
    constants: { timeDayLabel, timeMonthLabel, planbySizeOptions },
    states: { selectedMonth, timeFilter, planbySize },
    setters: { setPlanbySize },
  } = useOrderContext();

  const [weeks, setWeeks] = useState({});
  const [intervals, setIntervals] = useState({});
  const [selectedWeek, setSelectedWeek] = useState('1');

  const setCurrentWeek = useCallback(() => {
    const { weeks, intervals } = generatePlanbyWeeks(moment());
    const TODAY = String(moment().date()).padStart(2, '0');

    Object.keys(weeks).forEach(
      (week) => weeks[week].includes(TODAY) && setSelectedWeek(week)
    );

    setWeeks(weeks);
    setIntervals(intervals);
  }, []);

  useEffect(() => {
    setCurrentWeek();
  }, [setCurrentWeek]);

  const calendarHandler = (date) => {
    calendarOnChange(date);

    const { weeks, intervals } = generatePlanbyWeeks(date);

    setSelectedWeek('1');
    setWeeks(weeks);
    setIntervals(intervals);
  };

  return (
    <>
      <AddCeoMeet
        open={openMeetAdd}
        onClose={() => setOpenAddMeet(false)}
      />

      <CeoDetailDrawer />

      <div className='flex flex-col-reverse xl:flex-row justify-between gap-4.5 px-4.5 my-4.5'>
        <div className='flex gap-3 mx-auto lg:mx-0'>
          <Calendar
            label={moment(selectedMonth).format('YYYY, M-р сар')}
            value={selectedMonth}
            placement='left'
            onlyMonth
            labelWidth={142}
            labelRound={8}
            onChange={calendarHandler}
            nowOnClick={setCurrentWeek}
          />

          {timeFilter === timeDayLabel && (
            <Select
              options={Object.keys(weeks).map((week) => ({
                label: intervals[week],
                value: week,
              }))}
              value={selectedWeek}
              widthFit
              onChange={(sel) => setSelectedWeek(sel.value)}
            />
          )}
        </div>

        <div className='flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-4.5'>
          <span className='flex gap-3'>
            <Select
              options={[
                {
                  label: '7 хоногоор',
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
            <Select
              options={planbySizeOptions}
              value={planbySize}
              onChange={(sel) => setPlanbySize(sel.value)}
            />
          </span>

          <FilterPopover />
        </div>
      </div>

      <CalendarMode
        isByWeek={timeFilter === timeDayLabel}
        ceoSelectedWeek={selectedWeek}
        showAddCeoMeet={() => setOpenAddMeet(true)}
      />
    </>
  );
};

export default ContentCeo;
