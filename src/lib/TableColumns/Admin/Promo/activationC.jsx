import { dataType } from '@/lib/constants';

const getStatus = (value) => {
  switch (value) {
    case 'ACTIVE':
      return 'Идэвхтэй';
    case 'SOON':
      return 'Хүлээгдэж буй';
    case 'CANCELLED':
      return 'Цуцалсан';
    default:
      return '';
  }
};

export const activationC = [
  {
    accessorKey: 'code',
    header: 'Промо',
    enableColumnFilter: false,
    cell: ({ getValue }) => <b className='font-semibold'>{getValue()}</b>,
  },
  {
    accessorKey: 'phone',
    header: 'Утас',
    filterLabel: 'Утасны дугаар',
  },
  {
    accessorKey: 'name',
    header: 'Нэр',
  },
  {
    accessorKey: 'percent',
    header: 'Хөнгөлөлтийн хувь',
    cell: ({ getValue }) => getValue() && `${getValue()}%`,
  },
  {
    accessorKey: 'startDate',
    header: 'Эхлэх огноо',
    filterType: dataType.DATE,
  },
  {
    accessorKey: 'endDate',
    header: 'Дуусах огноо',
    filterType: dataType.DATE,
  },
  {
    accessorKey: 'statusCode',
    header: 'Төлөв',
    filterType: dataType.SELECT,
    optionItems: [
      {
        value: 'ACTIVE',
        name: 'Идэвхтэй',
      },
      {
        value: 'SOON',
        name: 'Хүлээгдэж буй',
      },
      {
        value: 'CANCELLED',
        name: 'Цуцалсан',
      },
    ],
  },
];
