import moment from 'moment';
import { dateFormats } from '@/lib/constants';

export const vacationC = [
  {
    accessorKey: '',
    header: 'Хамрах хугацаа',
    shownSort: false,
    cell: ({ row: { original: data } }) =>
      moment(data.startDate).format(dateFormats.WITHOUT_TIME) +
      ' ~ ' +
      moment(data.endDate).format(dateFormats.WITHOUT_TIME),
  },
  {
    accessorKey: 'dayName',
    header: 'Өдөр',
    shownSort: false,
    cell: ({ row: { original: data } }) =>
      `${data.dayName} ${data.startTime} ~ ${data.endTime}`,
  },
  {
    accessorKey: 'statusName',
    header: 'Төлөв',
  },
];
