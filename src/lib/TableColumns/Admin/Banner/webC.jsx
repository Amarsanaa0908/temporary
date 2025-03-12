import { Photo } from '@/ui';

const getCode = (code) => {
  if (String(code).includes('LOGIN')) {
    return 'Нэвтрэх';
  }

  if (String(code).includes('REGISTER')) {
    return 'Бүртгэл';
  }
};

export const webC = [
  {
    accessorKey: 'image',
    header: 'Баннер',
    shownSort: false,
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
    accessorKey: 'code',
    header: 'Ангилал',
    cell: ({ getValue }) => <center>{getCode(getValue())}</center>,
  },
];
