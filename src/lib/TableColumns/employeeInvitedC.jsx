import { dataType } from '@/lib/constants';

export const employeeInvitedC = [
  {
    accessorKey: 'nickname',
    header: 'Ажилтны нэр',
  },
  {
    accessorKey: 'phone',
    header: 'Утас',
    filterLabel: 'Утасны дугаар',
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
        value: 'ACTIVE',
        label: 'Хүлээгдэж буй',
      },
      {
        value: 'REJECTED',
        label: 'Татгалзсан',
      },
      {
        value: 'QUIT',
        label: 'Ажлаас хассан',
      },
      {
        value: 'CANCELLED',
        label: 'Цуцлагдсан',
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
