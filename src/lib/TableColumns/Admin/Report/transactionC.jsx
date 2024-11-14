import { dataType } from '@/lib/constants';

export const transactionC = [
  {
    accessorKey: 'companyName',
    header: 'Байгууллагын нэр',
  },
  {
    accessorKey: 'branchName',
    header: 'Салбарын нэр',
  },
  {
    accessorKey: 'customerName',
    header: 'Захиалагчийн нэр',
  },
  {
    accessorKey: 'customerPhone',
    header: 'Захиалагчийн утас',
  },
  {
    accessorKey: 'amt',
    header: 'Орлого',
    filterType: dataType.AMOUNT,
  },
  {
    accessorKey: 'createdAt',
    header: 'Үүссэн огноо',
    filterType: dataType.DATETIME,
  },
  {
    accessorKey: 'startDate',
    header: 'Эхлэх огноо',
    filterType: dataType.DATETIME,
  },
];
