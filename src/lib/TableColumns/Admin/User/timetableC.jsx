export const timetableC = [
  {
    accessorKey: 'dayName',
    header: 'Гараг',
    shownSort: false,
    cell: ({ getValue }) => <center>{getValue()}</center>,
  },
  {
    accessorKey: 'startTime',
    header: 'Ажлын цаг (Эхлэх)',
    shownSort: false,
    cell: ({ row: { original: data }, getValue }) => (
      <center>{data.active ? getValue() : '-'}</center>
    ),
  },
  {
    accessorKey: 'endTime',
    header: 'Ажлын цаг (Дуусах)',
    shownSort: false,
    cell: ({ row: { original: data }, getValue }) => (
      <center>{data.active ? getValue() : '-'}</center>
    ),
  },
  {
    accessorKey: 'lunchStartTime',
    header: 'Цайны цаг (Эхлэх)',
    shownSort: false,
    cell: ({ row: { original: data }, getValue }) => (
      <center>{data.active ? getValue() : '-'}</center>
    ),
  },
  {
    accessorKey: 'lunchEndTime',
    header: 'Цайны цаг (Дуусах)',
    shownSort: false,
    cell: ({ row: { original: data }, getValue }) => (
      <center>{data.active ? getValue() : '-'}</center>
    ),
  },
];
