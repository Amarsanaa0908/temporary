import { dataType } from '@/lib/constants';
import { getIfEmpty } from '@/lib/helper';
import { Tooltip } from '@/ui';

export const reviewC = [
  {
    accessorKey: 'firstName',
    header: 'Нэр',
  },
  {
    accessorKey: 'username',
    header: 'Утас',
    filterlabel: 'Утасны дугаар',
  },
  {
    accessorKey: 'statusName',
    accessorFilterKey: 'statusCode',
    header: 'Төлөв',
    filterType: dataType.SELECT,
    optionItems: [
      {
        value: 'SENT',
        label: 'Явуулсан',
      },
      {
        value: 'APPROVED',
        label: 'Зөвшөөрөгдсөн',
      },
      {
        value: 'REVIEW',
        label: 'Хүлээгдэж буй',
      },
      {
        value: 'DENIED',
        label: 'Татгалзсан',
      },
    ],
  },
  {
    accessorKey: 'title',
    header: 'Гарчиг',
    cell: ({ getValue }) => (
      <center>
        <Tooltip
          placement='top'
          content={
            <p className='w-[400px] whitespace-pre-wrap'>{getValue()}</p>
          }
        >
          <p className='w-[300px] whitespace-nowrap overflow-hidden truncate'>
            {getIfEmpty(getValue(), true)}
          </p>
        </Tooltip>
      </center>
    ),
  },
  {
    accessorKey: 'content',
    header: 'Мэдэгдэл',
    cell: ({ getValue }) => (
      <center>
        <Tooltip
          placement='top'
          content={
            <p className='w-[400px] whitespace-pre-wrap'>{getValue()}</p>
          }
        >
          <p className='w-[300px] whitespace-nowrap overflow-hidden truncate'>
            {getIfEmpty(getValue(), true)}
          </p>
        </Tooltip>
      </center>
    ),
  },
  {
    accessorKey: 'sendDate',
    header: 'Илгээх огноо',
    filterType: dataType.DATETIME,
  },
  {
    accessorKey: 'createdAt',
    header: 'Бүртгүүлсэн огноо',
    filterType: dataType.DATETIME,
  },
];
