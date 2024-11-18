import { dataType } from '@/lib/constants';

export const settingsC = [
  {
    accessorKey: 'firstName',
    header: 'Нэр',
  },
  {
    accessorKey: 'username',
    header: 'Утас',
    filterLabel: 'Утасны дугаар',
  },
  {
    accessorKey: 'limitCnt',
    header: 'Нийт эрх',
  },
  {
    accessorKey: 'limitAvailableCnt',
    header: 'Үлдсэн эрх',
  },
  {
    accessorKey: 'statusName',
    accessorFilterKey: 'status',
    header: 'Төлөв',
    filterType: dataType.SELECT,
    optionItems: [
      {
        value: 'ACTIVE',
        label: 'Идэвхтэй',
      },
      {
        value: 'CANCELLED',
        label: 'Цуцалсан',
      },
      {
        value: 'EXPIRED',
        label: 'Хугацаа дууссан',
      },
    ],
  },
  {
    accessorKey: 'createdAt',
    header: 'Бүртгүүлсэн огноо',
    filterType: dataType.DATETIME,
  },
];
