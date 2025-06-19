'use client';

import { useCallback, useEffect, useState } from 'react';
import { TbCirclePlus } from 'react-icons/tb';
import moment from 'moment';
import { generatePlanbyWeeks } from '@/lib/helper';
import { LinkIcon } from '@/utils/icons';
import { Calendar, Notification, Select } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { useOrderContext } from '@/context/OrderContext';
import CalendarMode from '@/components/Order/CalendarMode';
import FilterPopover from '@/components/Order/FilterPopover';
import AddCeoMeet from '@/components/Modals/Order/ActionDrawer/AddCeoMeet';
import CeoDetailDrawer from '@/components/Modals/Order/CeoDetailDrawer';

const ContentCeo = ({ calendarOnChange, timeFilterOnChange }) => {
  const { userInfo } = useMainContext();
  const {
    constants: { timeDayLabel, timeMonthLabel, planbySizeOptions },
    states: { selectedMonth, timeFilter, planbySize },
    setters: { setPlanbySize },
  } = useOrderContext();

  const [openAdd, setOpenAdd] = useState(false);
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

  const copyOrgaLinkHandler = async () => {
    if (userInfo?.slug) {
      try {
        const DOMAIN = process.env.NEXT_PUBLIC_DOMAIN;

        await navigator.clipboard.writeText(
          `${DOMAIN}/guest?org=${userInfo.slug}`
        );

        Notification.success({
          desc: 'Холбоос хуулагдлаа',
        });
      } catch (err) {
        Notification.error({
          title: 'Амжилтгүй',
          desc: 'Холбоос хуулагдсангүй',
        });
      }
    } else {
      Notification.error({
        title: 'Амжилтгүй',
        desc: 'Дахин оролдоно уу',
      });
    }
  };

  return (
    <>
      <AddCeoMeet
        open={openAdd}
        onClose={() => setOpenAdd(false)}
      />

      <CeoDetailDrawer />

      <div className='flex flex-col-reverse xl:flex-row justify-between gap-4.5 px-4.5 my-4.5'>
        <div className='flex gap-3 mx-auto lg:mx-0'>
          <Calendar
            label={moment(selectedMonth).format('YYYY, M-р сар')}
            value={selectedMonth}
            leftPlacement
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

          <div className='flex justify-between gap-4.5'>
            <span className='flex flex-wrap gap-2'>
              <FilterPopover />

              <button
                className='normal_btn gap-1 px-2 ml-2'
                onClick={copyOrgaLinkHandler}
              >
                <LinkIcon />
              </button>

              <button
                className='gap-1 px-[6px]'
                onClick={() => setOpenAdd(true)}
              >
                <TbCirclePlus size={20} />
                Захиалга нэмэх
              </button>
            </span>
          </div>
        </div>
      </div>

      <CalendarMode
        isByWeek={timeFilter === timeDayLabel}
        ceoSelectedWeek={selectedWeek}
        showAddCeoMeet={() => setOpenAdd(true)}
      />
    </>
  );
};

export default ContentCeo;
