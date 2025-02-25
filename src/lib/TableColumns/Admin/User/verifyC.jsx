import { dataType } from '@/lib/constants';

export const verifyC = [
  {
    accessorKey: 'lastName',
    header: 'Овог',
  },
  {
    accessorKey: 'firstName',
    header: 'Нэр',
  },
  {
    accessorKey: 'registerNo',
    header: 'РД',
    filterLabel: 'Регистрийн дугаар',
  },
  {
    accessorKey: 'updatedAt',
    header: 'Илгээсэн огноо',
    filterType: dataType.DATETIME,
  },
];
