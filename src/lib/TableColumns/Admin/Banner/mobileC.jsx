import { dataType } from '@/lib/constants';
import { Photo } from '@/ui';

export const mobileC = [
  {
    accessorKey: 'image',
    header: 'Баннер',
    enableColumnFilter: false,
    shownSort: false,
    cell: ({ getValue }) => (
      <center>
        <Photo
          className={getValue() ? 'w-28' : 'w-14'}
          image={getValue()}
        />
      </center>
    ),
  },
  {
    accessorKey: 'parentCategory',
    accessorFilterKey: 'parentCategoryCode',
    header: 'Ангилал',
    filterType: dataType.SELECT,
    optionAPI: 'ref?filters=["parent_code", "SERVICE_CATEGORY"]',
  },
  {
    accessorKey: 'category',
    accessorFilterKey: 'categoryCode',
    header: 'Дэд ангилал',
    parentCell: 'parentCategoryCode',
    filterType: dataType.SELECT,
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
    shownSort: false,
    cell: ({ getValue }) => <center>{getValue() ? getValue() : '---'}</center>,
  },
  {
    accessorKey: 'username',
    header: 'Хэрэглэгч',
    shownSort: false,
    cell: ({ getValue }) => <center>{getValue() ? getValue() : '---'}</center>,
  },
  {
    accessorKey: 'sortOrder',
    header: 'Дараалал',
    cell: ({ getValue }) => <center>{getValue()}</center>,
  },
];
