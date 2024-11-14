import { dataType } from '@/lib/constants';

export const payLogC = [
  {
    accessorKey: 'amount',
    header: 'Төлбөр',
    filterType: dataType.AMOUNT,
  },
  {
    accessorKey: 'description',
    header: 'Гүйлгээний утга',
  },
  {
    accessorKey: 'date',
    header: 'Шилжүүлсэн огноо',
    filterType: dataType.DATETIME,
  },
];
