export const timetableC = [
  {
    accessorKey: 'dayName',
    header: 'Гараг',
    shownSort: false,
  },
  {
    accessorKey: 'startTime',
    header: 'Ажлын цаг эхлэх',
    shownSort: false,
  },
  {
    accessorKey: 'endTime',
    header: 'Ажлын цаг дуусах',
    shownSort: false,
  },
  {
    accessorKey: 'lunchStartTime',
    header: 'Цайны цаг эхлэх',
    shownSort: false,
    cell: ({ row: { original: data }, getValue }) =>
      data.active ? getValue() : '-',
  },
  {
    accessorKey: 'lunchEndTime',
    header: 'Цайны цаг дуусах',
    shownSort: false,
    cell: ({ row: { original: data }, getValue }) =>
      data.active ? getValue() : '-',
  },
];
