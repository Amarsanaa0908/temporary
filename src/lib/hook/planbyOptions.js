'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useEpg } from '@nessprim/planby-pro';
import moment from 'moment';
import { dateFormats } from '../constants';
import { apiList, callPost } from '@/axios/api';
import { Notification } from '@/ui';

const CHANNEL_WIDTH = 100;

export const usePlanbyOptions = ({
  isCEO,
  ref,
  size,
  startDate,
  channels,
  contents,
  setDndPending,
  setPlanbyCellData,
  shownAction,
}) => {
  const dndLastEventRef = useRef('');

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

  const onDnDMouseUp = async (event) => {
    setDndPending(true);

    const isRealMove =
      event.since !== event.data.since ||
      event.till !== event.data.till ||
      event.data.employeeId !== event.targetChannelUuid;

    if (!isRealMove) {
      return false; // буцааж revert хий
    }

    const key = `${event.id}-${event.since}-${event.till}-${event.targetChannelUuid}`;
    if (dndLastEventRef.current === key) {
      return true; // аль хэдийн POST хийсэн тул дахин revert хийх шаардлагагүй
    }

    dndLastEventRef.current = key;

    try {
      const DATA = {
        orderId: event.id,
        employeeId: event.data.employeeId,
        targetEmployeeId: event.targetChannelUuid,
        serviceIds: event.data.services.map((service) => service.id),
        startDate: moment(event.since).format('YYYY-MM-DD HH:mm'),
        endDate: moment(event.till).format('YYYY-MM-DD HH:mm'),
      };

      const res = await callPost(`${apiList.order}/change`, DATA, true);
      const success = res?.status === true;

      if (!res?.status) {
        Notification.error({
          desc: 'Уг цаг дээр захиалга өгөх боломжгүй байна',
        });
      }

      return success;
    } catch (error) {
      return false;
    }
  };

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
      onDnDMouseUp: onDnDMouseUp,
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
