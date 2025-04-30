'use client';

import { useCallback, useEffect, useState } from 'react';
import { useEpg } from '@nessprim/planby-pro';
import moment from 'moment';
import { dateFormats } from '../constants';

const CHANNEL_WIDTH = 200;

export const usePlanbyOptions = ({
  isCEO,
  // isByWeek,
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
    // let width = 0;

    // if (isCEO) {
    //   let channelCount = 7;
    //   isByWeek && (channelCount = channels?.length > 0 ? channels.length : 1);

    //   width = parseInt((containerWidth - 64) / channelCount);
    // } else {
    //   const maxCount = containerWidth / CHANNEL_WIDTH;
    //   const channelCount = channels?.length > 0 ? channels.length : 1;
    //   const dynamicWidth = (containerWidth - 64) / channelCount;

    //   width = channelCount >= maxCount ? CHANNEL_WIDTH : parseInt(dynamicWidth);
    // }

    const maxCount = containerWidth / CHANNEL_WIDTH;
    const channelCount = channels?.length > 0 ? channels.length : 1;
    const dynamicWidth = (containerWidth - 64) / channelCount;

    const width =
      channelCount >= maxCount ? CHANNEL_WIDTH : parseInt(dynamicWidth);

    setChannelWidth(width);
  }, [
    // isCEO,
    // isByWeek,
    ref,
    channels,
  ]);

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

        setPlanbyCellData(DATA);
        shownAction();
      },
    },
    dnd: isCEO || {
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

  return { getEpgProps, getLayoutProps };
};
