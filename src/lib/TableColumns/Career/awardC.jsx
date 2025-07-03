import moment from 'moment';

export const awardC = [
  {
    accessorKey: 'startDate',
    header: 'Авсан он',
    cell: ({ getValue }) => (
      <center>{moment(getValue()).format('YYYY')}</center>
    ),
  },
  {
    accessorKey: 'name',
    header: 'Гавъяа, шагнал, цол',
  },
  {
    accessorKey: 'description',
    header: 'Тайлбар',
  },
];
