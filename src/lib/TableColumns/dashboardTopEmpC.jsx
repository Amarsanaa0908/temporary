import { Photo } from '@/ui';

export const dashboardTopEmpC = (type) => [
  {
    accessorKey: 'name',
    header: 'Топ 10 ажилтан',
    shownSort: false,
    cell: ({ row: { original: data } }) => (
      <div className='flex items-center gap-3'>
        <Photo
          width={36}
          height={36}
          image={data?.img}
          rounded
          defaultImage='/images/default_avatar.svg'
        />

        <div>
          <b className='font-semibold'>{data?.name}</b>
          <p className='text-sm'>{data?.categories}</p>
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'value',
    header: type === 'rate' ? 'Захиалгын тоо' : 'Үнэлгээ',
    shownSort: false,
    cell: ({ getValue }) => (
      <center className='text-primary font-bold'>{getValue()}</center>
    ),
  },
];
