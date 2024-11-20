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
    cell: ({ getValue }) => (
      <center>
        <Photo
          image={getValue()}
          width={120}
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
