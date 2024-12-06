import { dataType } from '@/lib/constants';
import { Photo } from '@/ui';

export const mobileC = [
  {
    accessorKey: 'imagePath',
    header: 'Баннер',
    enableColumnFilter: false,
    cell: ({ getValue }) => (
      <center>
        <Photo
          className='w-28'
          image={getValue()}
        />
      </center>
    ),
  },
  {
    accessorKey: 'parentCategoryName',
    header: 'Ангилал',
    filterType: dataType.SELECT,
    optionAPI: 'ref?filters=["parent_code", "SERVICE_CATEGORY"]',
  },
  {
    accessorKey: 'subCategoryName',
    accessorFilterKey: 'subCategoryCode',
    header: 'Дэд ангилал',
    parentCell: 'categoryCode',
    filterType: dataType.SELECT,
  },
  {
    accessorKey: 'imagePath',
    header: 'Баннер',
    cell: ({ getValue }) => (
      <center>
        <Photo
          className='w-28'
          image={getValue()}
        />
      </center>
    ),
  },
  {
    accessorKey: 'startDate',
    header: 'Эхлэх хугацаа',
    filterType: dataType.DATETIME,
  },
  {
    accessorKey: 'endDate',
    header: 'Дуусах хугацаа',
    filterType: dataType.DATETIME,
  },
  {
    accessorKey: 'link',
    header: 'Линк',
  },
  {
    accessorKey: 'username',
    header: 'Хэрэглэгч',
  },
  {
    accessorKey: 'sortOrder',
    header: 'Дараалал',
  },
  {
    accessorKey: 'status',
    header: 'Төлөв',
    filterType: dataType.SELECT,
    optionItetms: [
      {
        value: 'ИДЭВХТЭЙ',
        label: 'ИДЭВХТЭЙ',
      },
      {
        value: 'ХҮЛЭЭГДЭЖ БУЙ',
        label: 'ХҮЛЭЭГДЭЖ БУЙ',
      },
      {
        value: 'ЦУЦАЛСАН',
        label: 'ЦУЦАЛСАН',
      },
      {
        value: 'БИЕЛСЭН',
        label: 'БИЕЛСЭН',
      },
    ],
  },
];
