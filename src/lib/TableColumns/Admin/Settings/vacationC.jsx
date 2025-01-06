import moment from 'moment';
import { dateFormats } from '@/lib/constants';

export const vacationC = [
  {
    accessorKey: '',
    header: 'Хамрах хугацаа',
    shownSort: false,
    cell: ({ row: { original: data } }) => (
      <center>
        {moment(data.startDate).format(dateFormats.WITHOUT_TIME) +
          ' ~ ' +
          moment(data.endDate).format(dateFormats.WITHOUT_TIME)}
      </center>
    ),
  },
  {
    accessorKey: 'dayName',
    header: 'Өдөр',
    shownSort: false,
    cell: ({ row: { original: data } }) => (
      <center>{`${data.dayName} ${data.startTime} ~ ${data.endTime}`}</center>
    ),
  },
  {
    accessorKey: 'statusName',
    header: 'Төлөв',
  },
];
