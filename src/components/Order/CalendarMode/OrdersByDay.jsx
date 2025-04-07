'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Epg, Layout, useEpg } from '@nessprim/planby-pro';
import moment from 'moment';
import { PLANBY_DEFAULT_SIZE } from '@/lib/constants';
import ChannelsItem from '../Planby/ChannelsItem';
import GridCell from '../Planby/GridCell';
import ProgramsItem from '../Planby/ProgramsItem';
import CurrentTime from '../Planby/CurentTime';
import ActionDrawer from '@/components/Modals/Order/ActionDrawer';

const CHANNEL_WIDTH = 200;

const OrdersByDay = ({
  isLoading,
  planbySize,
  employees,
  orders,
  startDate,
  setIsLoading,
  showMemoModal,
}) => {
  const containerRef = useRef();

  const [openAction, setOpenAction] = useState(false);
  const [gridData, setGridData] = useState();
  const [channelWidth, setChannelWidth] = useState(CHANNEL_WIDTH);

  const calculateChannelWidth = useCallback(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.clientWidth;

      const maxCount = containerWidth / CHANNEL_WIDTH;
      const empCount = employees?.length > 0 ? employees.length : 1;
      const _width = (containerWidth - 64) / empCount;

      const width = empCount >= maxCount ? CHANNEL_WIDTH : parseInt(_width);

      setChannelWidth(width);
    }
  }, [employees]);

  useEffect(() => {
    calculateChannelWidth(); // Эхний тооцоолол

    if (!containerRef.current) return;

    // **ResizeObserver** ашиглан контейнерийн хэмжээг ажиглах
    const observer = new ResizeObserver(() => {
      calculateChannelWidth();
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect(); // Цэвэрлэх
  }, [calculateChannelWidth]);

  const channelsData = useMemo(() => employees, [employees]);
  const epgData = useMemo(() => orders, [orders]);

  const { getEpgProps, getLayoutProps } = useEpg({
    channels: channelsData,
    epg: epgData,
    startDate: startDate
      ? moment(startDate).format('YYYY-MM-DDT00:00:00')
      : moment().format('YYYY-MM-DDT00:00:00'),
    itemHeight: channelWidth,
    dayWidth: planbySize,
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
        /* event = { id, since, till, targetChannelUuid, data } */

        // console.log('onDnDMouseUp', event);
        console.log(
          `\x1b[1m Order ID: \x1b[0m ${event.id}\n` +
            `\x1b[1m Shine ajiltanID: \x1b[0m ${event.targetChannelUuid}\n` +
            `\x1b[1m Order start time: \x1b[0m ${moment(event.since).format(
              'HH:mm'
            )}`
        );
        // console.log('Shine ajiltanID:', event.targetChannelUuid);
        // console.log('Order start time:', moment(event.since).format('HH:mm'));

        return true; /* Boolean */
      },
      // onDnDSuccess: (event) => {
      /* event = { channelUuid, id, index, title, description, since, till, image, channelIndex, channelPosition } */
      //   console.log('onDnDSuccess', event);
      // },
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
        planbySize < PLANBY_DEFAULT_SIZE ? 'small_planby' : '',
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
