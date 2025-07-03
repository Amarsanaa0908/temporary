import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { Photo } from '@/ui';

export const employeeVacationC = [
  {
    accessorKey: 'nickname',
    header: 'Нэр',
    cell: ({ row: { original: data } }) => (
      <div className='flex items-center gap-2'>
        <Photo
          className='min-w-10 w-10 h-10'
          image={data?.profile_img}
          avatar
        />

        <p className='flex flex-col text-sm'>{data?.nickname}</p>
      </div>
    ),
  },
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
    accessorKey: 'typeName',
    header: 'Амралтын төрөл',
    shownSort: false,
    cell: ({ getValue }) => <center>{getValue()}</center>,
  },
  {
    accessorKey: 'statusName',
    header: 'Төлөв',
  },
];
