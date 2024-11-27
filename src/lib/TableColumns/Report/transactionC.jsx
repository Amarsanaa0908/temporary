import { dataType } from '@/lib/constants';

export const transactionC = [
  {
    accessorKey: 'startDate',
    header: 'Эхлэх огноо',
    filterType: dataType.DATETIME,
  },
  {
    accessorKey: 'createdAt',
    header: 'Үүссэн огноо',
    filterType: dataType.DATETIME,
  },
  {
    accessorKey: 'amt',
    header: 'Орлого',
    filterType: dataType.AMOUNT,
  },
  {
    accessorKey: 'customerName',
    header: 'Захиалагчийн нэр',
  },
  {
    accessorKey: 'customerPhone',
    header: 'Захиалагчийн утас',
  },
];
