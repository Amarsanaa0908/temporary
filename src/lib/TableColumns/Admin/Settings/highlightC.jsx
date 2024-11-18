import { dataType } from '@/lib/constants';

export const highlightC = [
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
    accessorKey: 'categoryName',
    accessorFilterKey: 'categoryCode',
    header: 'Ангилал',
    filterType: dataType.SELECT,
    optionAPI: 'ref?filters=[["parent_code", "SERVICE_CATEGORY"]]',
  },
  {
    accessorKey: 'subCategoryName',
    accessorFilterKey: 'subCategoryCode',
    header: 'Дэд ангилал',
    parentCell: 'categoryCode',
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
    accessorKey: 'status',
    header: 'Төлөв',
    filterType: dataType.SELECT,
    optionItems: [
      {
        value: 'ХҮЛЭЭГДЭЖ БУЙ',
        label: 'Хүлээгдэж буй',
      },
      {
        value: 'ИДЭВХТЭЙ',
        label: 'Идэвхтэй',
      },
      {
        value: 'БИЕЛСЭН',
        label: 'Биелсэн',
      },
      {
        value: 'ЦУЦАЛСАН',
        label: 'Цуцалсан',
      },
    ],
  },
];
