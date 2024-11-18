import { dataType } from '@/lib/constants';

export const payInfoC = [
  {
    accessorKey: 'amount',
    header: 'Төлбөр',
    filterType: dataType.AMOUNT,
  },
  {
    accessorKey: 'code',
    header: 'Код',
  },
  {
    accessorKey: 'phone',
    header: 'Утас',
    filterLabel: 'Утасны дугаар',
  },
  {
    accessorKey: 'promo',
    header: 'Промо код',
  },
  {
    accessorKey: 'date',
    header: 'Үүссэн огноо',
    filterType: dataType.DATETIME,
  },
];
