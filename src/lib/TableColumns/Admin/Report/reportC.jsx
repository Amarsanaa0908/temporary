import { FaRegRectangleXmark, FaRegSquareCheck } from 'react-icons/fa6';

export const reportC = [
  {
    accessorKey: 'name',
    header: 'Багц',
  },
  {
    accessorKey: 'intervalName',
    header: 'Багцын хугацаа',
  },
  {
    accessorKey: 'accReport',
    header: 'Гүйлгээний тайлан харах',
    cell: ({ getValue }) => (
      <center className='min-w-8 text-xl'>
        {getValue() ? (
          <FaRegSquareCheck color='green' />
        ) : (
          <FaRegRectangleXmark color='red' />
        )}
      </center>
    ),
  },
  {
    accessorKey: 'accExcel',
    header: 'Гүйлгээний тайлан татах',
    cell: ({ getValue }) => (
      <center className='min-w-8 text-xl'>
        {getValue() ? (
          <FaRegSquareCheck color='green' />
        ) : (
          <FaRegRectangleXmark color='red' />
        )}
      </center>
    ),
  },
  {
    accessorKey: 'orderReport',
    header: 'Захиалгын тайлан харах',
    cell: ({ getValue }) => (
      <center className='min-w-8 text-xl'>
        {getValue() ? (
          <FaRegSquareCheck color='green' />
        ) : (
          <FaRegRectangleXmark color='red' />
        )}
      </center>
    ),
  },
  {
    accessorKey: 'orderExcel',
    header: 'Захиалгын тайлан татах',
    cell: ({ getValue }) => (
      <center className='min-w-8 text-xl'>
        {getValue() ? (
          <FaRegSquareCheck color='green' />
        ) : (
          <FaRegRectangleXmark color='red' />
        )}
      </center>
    ),
  },
  {
    accessorKey: 'incomeReport',
    header: 'Орлогын тайлан харах',
    cell: ({ getValue }) => (
      <center className='min-w-8 text-xl'>
        {getValue() ? (
          <FaRegSquareCheck color='green' />
        ) : (
          <FaRegRectangleXmark color='red' />
        )}
      </center>
    ),
  },
  {
    accessorKey: 'incomeExcel',
    header: 'Орлогын тайлан татах',
    cell: ({ getValue }) => (
      <center className='min-w-8 text-xl'>
        {getValue() ? (
          <FaRegSquareCheck color='green' />
        ) : (
          <FaRegRectangleXmark color='red' />
        )}
      </center>
    ),
  },
  {
    accessorKey: 'topReport',
    header: 'Топ тайлан харах',
    cell: ({ getValue }) => (
      <center className='min-w-8 text-xl'>
        {getValue() ? (
          <FaRegSquareCheck color='green' />
        ) : (
          <FaRegRectangleXmark color='red' />
        )}
      </center>
    ),
  },
  {
    accessorKey: 'topExcel',
    header: 'Топ тайлан татах',
    cell: ({ getValue }) => (
      <center className='min-w-8 text-xl'>
        {getValue() ? (
          <FaRegSquareCheck color='green' />
        ) : (
          <FaRegRectangleXmark color='red' />
        )}
      </center>
    ),
  },
];
