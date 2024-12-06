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
          className='w-10 h-10'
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
    accessorKey: 'typeName',
    header: 'Амралтын төрөл',
    shownSort: false,
  },
  {
    accessorKey: 'statusName',
    header: 'Төлөв',
  },
];
