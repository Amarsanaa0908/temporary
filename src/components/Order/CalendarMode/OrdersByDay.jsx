'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Epg, Layout } from '@nessprim/planby-pro';
import moment from 'moment';
import { PLANBY_DEFAULT_SIZE } from '@/lib/constants';
import { usePlanbyOptions } from '@/lib/hook/planbyOptions';
import { generatePlanbyWeeks, weekToMGL } from '@/lib/helper';
import { callGet } from '@/axios/api';
import { useOrderContext } from '@/context/OrderContext';
import ChannelsItem from '../Planby/ChannelsItem';
import GridCell from '../Planby/GridCell';
import ProgramsItem from '../Planby/ProgramsItem';
import CurrentTime from '../Planby/CurentTime';

const OrdersByDay = ({
  isByWeek,
  ceoSelectedWeek,
  showMemoModal,
  showAddCeoMeet,
}) => {
  const containerRef = useRef();

  const [timetable, setTimetable] = useState([]);

  const {
    states: { isCEO, isLoading, employees, orders, selectedMonth, planbySize },
    setters: { setIsLoading, setDndPending, setPlanbyCellData },
    handlers: { handleVisibleActionDrawer },
  } = useOrderContext();

  const getTempDate = (date, fallbackTime = '00:00:00') => {
    const time = date ? moment(date).format('HH:mm:ss') : fallbackTime;

    return moment(`2000-01-01T${time}`).toISOString();
  };

  const getDayChannelsItem = (day) => {
    const date = moment(selectedMonth).format(`YYYY-MM-${day}`);

    return {
      uuid: `CEOORDER${date}`,
      day: moment(new Date(date)).format('MM/DD'),
      dayCode: weekToMGL({ day: moment(new Date(date)).format('dddd') }),
      timetable,
    };
  };

  const channels = useMemo(() => {
    let channels = employees;

    if (isCEO) {
      const { weeks } = generatePlanbyWeeks(selectedMonth);
      let days;

      if (isByWeek) {
        days = weeks[ceoSelectedWeek].map((day) => getDayChannelsItem(day));
      } else {
        const daysInMonth = moment(selectedMonth).daysInMonth();

        days = Array.from({ length: daysInMonth }, (_, idx) =>
          getDayChannelsItem(idx + 1)
        );
      }

      channels = days;
    }

    return channels;
  }, [isCEO, isByWeek, selectedMonth, ceoSelectedWeek, timetable, employees]);

  const contents = useMemo(() => {
    let contents = orders;

    if (isCEO) {
      contents = orders.map((item) => ({
        ...item,
        channelUuid: `CEOORDER${moment(item.since).format('YYYY-MM-DD')}`,
        since: getTempDate(item.since),
        till: getTempDate(item.till),
      }));
    }

    return contents;
  }, [isCEO, orders]);

  const openAddDrawer = () => {
    if (isCEO) {
      showAddCeoMeet();
    } else {
      handleVisibleActionDrawer('add');
    }
  };

  const { getEpgProps, getLayoutProps } = usePlanbyOptions({
    isCEO,
    isByWeek,
    ref: containerRef,
    size: planbySize,
    startDate: isCEO ? getTempDate() : selectedMonth,
    channels,
    contents,
    setDndPending,
    setPlanbyCellData,
    shownAction: openAddDrawer,
  });

  const ceoGenerateNowPosition = () => {
    const layout = document.querySelector('.planby-layout'); // className-ээр элемент олох
    const times = document.querySelectorAll('.planby-timeline-box'); // Тухайн className-тэй бүх элементүүдийг олох

    let topPosition = 0;

    const wrapperH = containerRef?.current.clientHeight;
    const nowTime = moment().format('HH:00');

    Array.from(times).forEach((time) => {
      if (time.innerText === nowTime) {
        const rect = time.getBoundingClientRect(); // Элементийн байрлалыг авах

        topPosition = rect.top - wrapperH;
      }
    });

    layout && (layout.scrollTop = topPosition);
  };

  useEffect(() => {
    if (isCEO) {
      ceoGenerateNowPosition();

      callGet('/timetable').then((res) => {
        if (res?.items?.length > 0) {
          setTimetable(res.items);
        }
      });
    }
  }, [isCEO]);

  return (
    <div
      ref={containerRef}
      className={[
        'h-[calc(100vh-196px)] border-t',
        planbySize < PLANBY_DEFAULT_SIZE ? 'small_planby' : '',
      ].join(' ')}
    >
      <Epg
        {...getEpgProps()}
        className='!p-0'
        isLoading={isLoading}
        loader={
          <div className='absolute z-10 w-full h-full grid place-content-center bg-white'>
            <span className='load_spinner w-6' />
          </div>
        }
      >
        <Layout
          {...getLayoutProps()}
          renderCurrentTime={(props) => <CurrentTime {...props} />}
          renderChannel={({ channel, ...rest }) => (
            <ChannelsItem
              key={channel.uuid}
              isCEO={isCEO}
              channel={channel}
              {...rest}
            />
          )}
          renderGridCell={({ id, ...rest }) => (
            <GridCell
              key={id}
              selectedMonth={selectedMonth}
              {...rest}
            />
          )}
          renderProgram={({ program, ...rest }) => (
            <ProgramsItem
              key={program.data.id}
              program={program}
              handleIsLoading={setIsLoading}
              handleShowMemoModal={showMemoModal}
              {...rest}
            />
          )}
        />
      </Epg>
    </div>
  );
};

export default OrdersByDay;
