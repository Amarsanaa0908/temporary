import { dataType } from '@/lib/constants';

export const invitedC = [
  {
    accessorKey: 'name',
    header: 'Салбарын нэр',
  },
  {
    accessorKey: 'phone',
    header: 'Утас',
    accessorFilterKey: 'Утасны дугаар',
  },
  {
    accessorKey: 'status',
    header: 'Төлөв',
    filterType: dataType.SELECT,
    optionItems: [
      {
        value: 'ACCEPTED',
        label: 'Зөвшөөрсөн',
      },
      {
        value: 'DENIED',
        label: 'Татгалзсан',
      },
      {
        value: 'PENDING',
        label: 'Хүлээгдэж буй',
      },
    ],
  },
  {
    accessorKey: 'createdAt',
    header: 'Хүсэлт илгээсэн огноо',
    filterType: dataType.DATETIME,
  },
  {
    accessorKey: 'updatedAt',
    header: 'Хүсэлтэд хариулсан огноо',
    filterType: dataType.DATETIME,
  },
];
