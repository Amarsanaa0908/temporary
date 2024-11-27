import { dataType } from '@/lib/constants';

export const topC = (type) => {
  let key;
  let header;

  switch (type) {
    case 'user':
      key = 'username';
      header = 'Хэрэглэгчийн';
      break;
    case 'employee':
      key = 'nickname';
      header = 'Ажилтны';
      break;
    case 'service':
      key = 'name';
      header = 'Үйлчилгээний';
      break;
    default:
      key = '';
      header = '';
  }

  const PHONE_COLUMNS = [
    {
      accessorKey: key,
      header: `${header} нэр`,
    },
    {
      accessorKey: 'phone',
      header: 'Хэрэглэгчийн утас',
    },
    {
      accessorKey: 'total',
      header: 'Орлого',
      filterType: dataType.AMOUNT,
    },
    {
      accessorKey: 'cnt',
      header: 'Захиалгын давтамж',
    },
  ];

  const COLUMNS = PHONE_COLUMNS.filter((item) => item.accessorKey !== 'phone');

  return type === 'user' ? PHONE_COLUMNS : COLUMNS;
};
