import { dataType } from '@/lib/constants';

export const registrationC = [
  {
    accessorKey: 'promoCode',
    header: 'Промо',
    enableColumnFilter: false,
    cell: ({ getValue }) => <b className='font-semibold'>{getValue()}</b>,
  },
  {
    accessorKey: 'phone',
    header: 'Утас',
    filterLabel: 'Утасны дугаар',
  },
  {
    accessorKey: 'lastname',
    header: 'Овог',
  },
  {
    accessorKey: 'firstname',
    header: 'Нэр',
  },
  {
    accessorKey: 'createdAt',
    header: 'Үүсгэсэн огноо',
    filterType: dataType.DATETIME,
  },
];
