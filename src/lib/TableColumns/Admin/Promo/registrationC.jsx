import { dataType } from '@/lib/constants';

export const registrationC = [
  {
    accessorKey: 'promoCode',
    header: 'Промо',
    enableColumnFilter: false,
    cell: ({ getValue }) => <b>{getValue()}</b>,
  },
  {
    accessorKey: 'phone',
    header: 'Утас',
    filterLabel: 'Утасны дугаар',
  },
  {
    accessorKey: 'lastname',
    header: 'Овог',
  },
  {
    accessorKey: 'firstname',
    header: 'Нэр',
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
];
