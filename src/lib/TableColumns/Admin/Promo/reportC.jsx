import { dataType } from '@/lib/constants';

export const reportC = [
  {
    accessorKey: 'code',
    header: 'Промо',
    cell: ({ getValue }) => <b className='font-semibold'>{getValue()}</b>,
  },
  {
    accessorKey: 'phone',
    header: 'Утас',
    filterLabel: 'Утасны дугаар',
  },
  {
    accessorKey: 'name',
    header: 'Нэр',
  },
  {
    accessorKey: 'company',
    header: 'Ажлын газрын нэр',
  },
  {
    accessorKey: 'package',
    header: 'Багц',
  },
  {
    accessorKey: 'amount',
    header: 'Нийт төлбөр',
    filterType: dataType.AMOUNT,
  },
  {
    accessorKey: 'createdAt',
    header: 'Үүсгэсэн огноо',
    filterType: dataType.DATETIME,
  },
];
