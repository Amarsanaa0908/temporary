import { dataType } from '@/lib/constants';

export const listC = [
  {
    accessorKey: 'username',
    header: 'Утас',
    filterLabel: 'Утасны дугаар',
  },
  {
    accessorKey: 'lastName',
    header: 'Овог',
  },
  {
    accessorKey: 'firstName',
    header: 'Нэр',
  },
  {
    accessorKey: 'createdAt',
    header: 'Үүсгэсэн огноо',
    filterType: dataType.DATETIME,
  },
];
