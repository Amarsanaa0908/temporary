import React, { useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from '@tanstack/react-table';
import moment from 'moment';
import { Photo } from '@/ui';

// Sample data
const data = [
  {
    cnt: 1,
    day: '2024-11-12',
    employeeId: '45ff5864...',
    nickname: 'bujee',
    image:
      'https://static1.srcdn.com/wordpress/wp-content/uploads/2024/10/goku-in-super-saiyan-blue.jpg',
  },
  {
    cnt: 3,
    day: '2024-11-13',
    employeeId: '45ff5864...',
    nickname: 'bujee',
    image:
      'https://static1.srcdn.com/wordpress/wp-content/uploads/2024/10/goku-in-super-saiyan-blue.jpg',
  },
  {
    cnt: 1,
    day: '2024-11-18',
    employeeId: '45ff5864...',
    nickname: 'bujee',
    image:
      'https://static1.srcdn.com/wordpress/wp-content/uploads/2024/10/goku-in-super-saiyan-blue.jpg',
  },
  {
    cnt: 2,
    day: '2024-11-18',
    employeeId: 'f1f393c5...',
    nickname: 'jiji make up artist',
    image: '',
  },
  {
    cnt: 1,
    day: '2024-11-12',
    employeeId: 'f1f393c5...',
    nickname: 'jiji make up artist',
    image: '',
  },
  {
    cnt: 4,
    day: '2024-11-13',
    employeeId: 'f1f393c5...',
    nickname: 'jiji make up artist',
    image: '',
  },
  {
    cnt: 4,
    day: '2024-11-13',
    employeeId: 'a2ee7073...',
    nickname: 'uuree',
    image: '',
  },
  {
    cnt: 1,
    day: '2024-11-12',
    employeeId: 'a2ee7073...',
    nickname: 'uuree',
    image: '',
  },
];

const ExampleTbl = ({ selectMonth }) => {
  // Generate an array of days in the current month
  const daysArray = useMemo(() => {
    const year = moment(selectMonth).year();
    const month = moment(selectMonth).month();
    const daysInMonth = moment(selectMonth).daysInMonth();

    return Array.from({ length: daysInMonth }, (_, i) =>
      moment({ year, month, day: i + 1 }).format('YYYY-MM-DD')
    );
  }, [selectMonth]);

  // Group data by nickname and day (memoize it to avoid unnecessary recalculations)
  const groupedData = useMemo(() => {
    return data.reduce((acc, { day, cnt, nickname, image }) => {
      if (!acc[nickname]) acc[nickname] = {};
      const dayNumber = moment(day).date(); // Extract day (DD) using Moment.js
      acc[nickname][dayNumber] = (acc[nickname][dayNumber] || 0) + cnt;
      return acc;
    }, {});
  }, [data]);

  // Prepare table data (memoized to prevent unnecessary recalculations)
  const tableData = useMemo(() => {
    return Object.entries(groupedData).map(([nickname, counts]) => ({
      nickname,
      image: data.find((item) => item.nickname === nickname)?.image || '', // Handle image
      ...daysArray.reduce((acc, day) => {
        const dayNumber = moment(day).date(); // Extract day number using Moment.js
        acc[dayNumber] = counts[dayNumber] || '-';
        return acc;
      }, {}),
    }));
  }, [groupedData, daysArray]);

  // Define columns dynamically (memoized to prevent unnecessary recalculations)
  const columns = useMemo(
    () => [
      {
        accessorKey: 'nickname',
        header: 'Nickname',
        cell: ({ row: { original: rowData } }) => (
          <div className='flex items-center gap-3'>
            <Photo
              width={32}
              height={32}
              image={rowData?.image}
              defaultImage='/images/default_avatar.svg'
              rounded
            />

            <div>
              <b className='font-semibold'>{rowData?.nickname}</b>
            </div>
          </div>
        ),
      },
      ...daysArray.map((day) => ({
        accessorKey: String(moment(day).date()), // Ensure it's a string
        header: `${moment(day).date()} Да`, // Header format like '6 Да'
      })),
    ],
    [daysArray]
  );

  // Initialize the table
  const table = useReactTable({
    data: tableData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table className='min-w-full table-auto border border-gray-300'>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th
                key={header.id}
                className='border px-4 py-2'
              >
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext()
                )}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr
            key={row.id}
            className='text-center'
          >
            {row.getVisibleCells().map((cell) => (
              <td
                key={cell.id}
                className='border px-4 py-2'
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ExampleTbl;
