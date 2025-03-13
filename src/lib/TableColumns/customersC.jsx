import { Tooltip } from '@/ui';
import { dataType } from '../constants';
import { getIfEmpty } from '../helper';

export const customersC = [
  {
    accessorKey: 'name',
    header: 'Нэр',
  },
  {
    accessorKey: 'phone',
    header: 'Утас',
    filterLabel: 'Утасны дугаар',
  },
  {
    accessorKey: 'done',
    header: 'Ирсэн захиалга',
    cell: ({ getValue }) => (
      <center>{getValue() === 0 ? '-' : getValue()}</center>
    ),
  },

  {
    accessorKey: 'active',
    header: 'Идэвхтэй захиалга',
    cell: ({ getValue }) => (
      <center>{getValue() === 0 ? '-' : getValue()}</center>
    ),
  },
  {
    accessorKey: 'cancelled',
    header: 'Цуцалсан захиалга',
    cell: ({ getValue }) => (
      <center>{getValue() === 0 ? '-' : getValue()}</center>
    ),
  },
  {
    accessorKey: 'notDone',
    header: 'Ирээгүй захиалга',
    cell: ({ getValue }) => (
      <center>
        {getValue() === 0 ? '-' : <p className='text-red-500'>{getValue()}</p>}
      </center>
    ),
  },
  {
    accessorKey: 'notes',
    header: 'Тэмдэглэл',
    shownSort: false,
    cell: ({ getValue }) => (
      <center>
        <Tooltip
          placement='top'
          content={getValue()}
        >
          <p className='w-[200px] whitespace-nowrap overflow-hidden truncate'>
            {getIfEmpty(getValue(), true)}
          </p>
        </Tooltip>
      </center>
    ),
  },
  {
    accessorKey: 'firstOrder',
    header: 'Огноо',
    filterType: dataType.DATETIME,
  },
];
