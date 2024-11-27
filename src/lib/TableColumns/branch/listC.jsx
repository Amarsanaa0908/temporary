import { dataType } from '@/lib/constants';

export const listC = [
  {
    accessorKey: 'nickname',
    header: 'Салбарын нэр',
  },
  {
    accessorKey: 'phone',
    header: 'Утас',
    accessorFilterKey: 'Утасны дугаар',
  },
  {
    accessorKey: 'createdAt',
    header: 'Үүсгэсэн огноо',
    filterType: dataType.DATETIME,
  },
];
