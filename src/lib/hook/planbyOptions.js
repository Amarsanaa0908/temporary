'use client';

import { useCallback, useEffect, useState } from 'react';
import { useEpg } from '@nessprim/planby-pro';
import moment from 'moment';
import { dateFormats } from '../constants';
import { apiList, callPost } from '@/axios/api';

const CHANNEL_WIDTH = 200;

export const usePlanbyOptions = ({
  isCEO,
  ref,
  size,
  startDate,
  channels,
  contents,
  setPlanbyCellData,
  shownAction,
}) => {
  const [channelWidth, setChannelWidth] = useState(CHANNEL_WIDTH);

  const calculateChannelWidth = useCallback(() => {
    if (!ref.current) return;

    const containerWidth = ref.current.clientWidth;

    const maxCount = containerWidth / (isCEO ? 100 : CHANNEL_WIDTH);
    const channelCount = channels?.length > 0 ? channels.length : 1;
    const dynamicWidth = (containerWidth - 64) / channelCount;

    const width =
      channelCount >= maxCount ? CHANNEL_WIDTH : parseInt(dynamicWidth);

    setChannelWidth(width);
  }, [ref, channels]);

  useEffect(() => {
    calculateChannelWidth(); // Эхний тооцоолол

    if (!ref.current) return;

    /* ~~ResizeObserver~~ ашиглан контейнерийн хэмжээг ажиглах */
    const observer = new ResizeObserver(() => {
      calculateChannelWidth();
    });

    observer.observe(ref.current);
    return () => observer.disconnect(); // Цэвэрлэх
  }, [calculateChannelWidth]);

  const { getEpgProps, getLayoutProps } = useEpg({
    channels,
    epg: contents,
    startDate: moment(startDate ? startDate : new Date()).format(
      'YYYY-MM-DDT00:00:00'
    ),
    itemHeight: channelWidth,
    dayWidth: size,
    sidebarWidth: isCEO ? 68 : 100,
    isCurrentTime: true,
    isVerticalMode: true,
    grid: {
      enabled: true,
      onGridItemClick: (props) => {
        const _startDate = isCEO
          ? moment(String(props.channelUuid).split('CEOORDER')[1]).format(
              dateFormats.WITHOUT_TIME
            )
          : props.date;

        const DATA = {
          employeeId: props.channelUuid,
          startDate: _startDate,
          orderTime:
            String(props.since).split(':')[0] +
            ':' +
            String(props.since).split(':')[1],
        };

        console.log('grid data', DATA);

        setPlanbyCellData(DATA);
        shownAction();
      },
    },
    dnd: isCEO || {
      enabled: true,
      mode: 'multi-rows',
      onDnDMouseUp: async (event) => {
        // /* event = { id, since, till, targetChannelUuid, data } */
        // console.log(
        //   `\x1b[1m Order ID: \x1b[0m ${event.id}\n` +
        //     `\x1b[1m Shine ajiltanID: \x1b[0m ${event.targetChannelUuid}\n` +
        //     `\x1b[1m AjiltanID: \x1b[0m ${event.data.employeeId}\n` +
        //     `\x1b[1m Services: \x1b[0m ${event.data.services.map(
        //       (service) => service.id
        //     )}\n` +
        //     `\x1b[1m Order start time: \x1b[0m ${moment(event.since).format(
        //       'HH:mm'
        //     )}\n` +
        //     `\x1b[1m Order end time: \x1b[0m ${moment(event.till).format(
        //       'HH:mm'
        //     )}\n`
        // );

        const DATA = {
          orderId: event.id,
          employeeId: event.data.employeeId,
          targetEmployeeId: event.targetChannelUuid,
          serviceIds: event.data.services.map((service) => service.id),
          startDate: moment(event.since).format('YYYY-MM-DD HH:mm'),
          endDate: moment(event.till).format('YYYY-MM-DD HH:mm'),
        };

        const res = await callPost(`${apiList.order}/change`, DATA);

        return res?.status; /* Boolean */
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

  return { getEpgProps, getLayoutProps };
};
