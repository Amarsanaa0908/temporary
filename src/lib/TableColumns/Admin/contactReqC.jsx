import { Tooltip } from '@/ui';
import { dataType } from '@/lib/constants';
import { getIfEmpty } from '@/lib/helper';

export const contactReqC = [
  {
    accessorKey: 'content',
    header: 'Утга',
    cell: ({ getValue }) => (
      <center>
        <Tooltip
          placement='top'
          content={
            <p className='w-[300px] whitespace-pre-wrap'>{getValue()}</p>
          }
        >
          <p className='w-[200px] whitespace-nowrap overflow-hidden truncate'>
            {getIfEmpty(getValue(), true)}
          </p>
        </Tooltip>
      </center>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Мэдээлэл өгсөн эсэх',
  },
  {
    accessorKey: 'assigned_to',
    header: 'Хариуцсан ажилтан',
  },
  {
    accessorKey: 'result',
    header: 'Үр дүн',
  },
  {
    accessorKey: 'created_at',
    header: 'Огноо',
    filterType: dataType.DATETIME,
  },
];
