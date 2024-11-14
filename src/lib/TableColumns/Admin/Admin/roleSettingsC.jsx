import { dataType } from '@/lib/constants';

export const roleSettingsC = [
  {
    accessorKey: 'role',
    header: 'Эрх',
  },
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    accessorKey: 'createdAt',
    header: 'Үүсгэсэн огноо',
    filterType: dataType.DATETIME,
  },
  {
    accessorKey: 'updatedAt',
    header: 'Сүүлд шинэчилсэн огноо',
    filterType: dataType.DATETIME,
  },
];
