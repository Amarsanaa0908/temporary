import moment from 'moment';

export const educationC = [
  {
    header: 'Огноо',
    cell: ({ row: { original: data } }) => (
      <div className='w-full flex justify-center gap-1 text-nowrap'>
        {moment(data.startDate).format('YYYY-MM')}
        <p>~</p>
        {moment(data.endDate).format('YYYY-MM')}
      </div>
    ),
  },
  {
    accessorKey: 'level',
    header: 'Боловсролын зэрэг',
  },
  {
    accessorKey: 'country',
    header: 'Улс',
  },
  {
    accessorKey: 'name',
    header: 'Сургууль',
  },
  {
    accessorKey: 'field',
    header: 'Мэргэжил',
  },
];
