'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Epg, Layout, useEpg } from '@nessprim/planby-pro';
import moment from 'moment';
import { PLANBY_DEFAULT_SIZE } from '@/lib/constants';
import ChannelsItem from '../Planby/ChannelsItem';
import GridCell from '../Planby/GridCell';
import ProgramsItem from '../Planby/ProgramsItem';
import CurrentTime from '../Planby/CurentTime';
import ActionDrawer from '@/components/Modals/Order/ActionDrawer';

const ITEM_WIDTH = 200;

const OrdersByDay = ({
  isLoading,
  calendarSize,
  employees,
  orders,
  startDate,
  setIsLoading,
  showMemoModal,
}) => {
  const containerRef = useRef();

  const [openAction, setOpenAction] = useState(false);
  const [gridData, setGridData] = useState();
  const [itemWidth, setItemWidth] = useState(ITEM_WIDTH);

  useEffect(() => {
    if (containerRef.current) {
      const itemMaxCount = containerRef.current.clientWidth / ITEM_WIDTH;
      const employeesCount = employees?.length > 0 ? employees.length : 1;
      const _width = (containerRef.current.clientWidth - 64) / employeesCount;

      const width =
        employeesCount >= itemMaxCount ? ITEM_WIDTH : parseInt(_width);

      setItemWidth(width);
    }
  }, [containerRef, employees]);

  const channelsData = useMemo(() => employees, [employees]);
  const epgData = useMemo(() => orders, [orders]);

  const { getEpgProps, getLayoutProps } = useEpg({
    channels: channelsData,
    epg: epgData,
    startDate: startDate
      ? moment(startDate).format('YYYY-MM-DDT00:00:00')
      : moment().format('YYYY-MM-DDT00:00:00'),
    itemHeight: itemWidth,
    dayWidth: calendarSize,
    isCurrentTime: true,
    isVerticalMode: true,
    grid: {
      enabled: true,
      onGridItemClick: (props) => {
        const DATA = {
          employeeId: props.channelUuid,
          startDate: props.date,
          orderTime:
            String(props.since).split(':')[0] +
            ':' +
            String(props.since).split(':')[1],
        };

        setGridData(DATA);
        setOpenAction(true);
      },
    },
    dnd: {
      enabled: true,
      mode: 'multi-rows',
      onDnDMouseUp: async (event) => {
        // Event object contains new since and till values of the dragged program
        // event = { id, since, till, targetChannelUuid, data }
        console.log('onDnDMouseUp', event);

        return true; // true or false
      },
      onDnDSuccess: (event) => {
        // event = { channelUuid, id, index, title, description, since, till, image, channelIndex, channelPosition }
        console.log('onDnDSuccess', event);
      },
    },
    theme: {
      primary: {
        600: 'white',
        900: 'white',
      },
      grey: { 300: 'black' },
      gradient: {
        blue: {
          300: '',
          600: '',
          900: '',
        },
      },
      text: {
        grey: {
          300: 'gray',
          500: 'gray',
        },
      },
    },
  });

  return (
    <div
      ref={containerRef}
      className={[
        'border-t',
        calendarSize < PLANBY_DEFAULT_SIZE ? 'small_planby' : '',
      ].join(' ')}
      style={{ height: 'calc(100vh - 196px)' }}
    >
      <ActionDrawer
        open={openAction}
        isLoading={isLoading}
        gridData={gridData}
        employees={employees}
        setIsLoading={setIsLoading}
        onClose={() => setOpenAction(false)}
      />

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
              key={channel.id}
              channel={channel}
              {...rest}
            />
          )}
          renderGridCell={({ id, ...rest }) => (
            <GridCell
              key={id}
              startDate={startDate}
              {...rest}
            />
          )}
          renderProgram={({ program, ...rest }) => (
            <ProgramsItem
              key={program.data.id}
              employees={employees}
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
