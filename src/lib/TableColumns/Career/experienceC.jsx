import moment from 'moment';

export const experienceC = [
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
    accessorKey: 'occupation',
    header: 'Албан тушаал',
  },
  {
    accessorKey: 'field',
    header: 'Ажлын байрны чиглэл',
  },
  {
    accessorKey: 'name',
    header: 'Байгууллагын нэр',
  },
  {
    accessorKey: 'description',
    header: 'Тайлбар',
  },
];
