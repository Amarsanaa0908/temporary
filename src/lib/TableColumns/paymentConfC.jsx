import { dataType } from '@/lib/constants';

export const paymentConfC = [
  {
    accessorKey: 'name',
    header: 'Нэр',
  },
  {
    accessorKey: 'intervalName',
    header: 'Хугацаа',
  },
  {
    accessorKey: 'amt',
    header: 'Төлбөр',
    filterType: dataType.AMOUNT,
  },
  {
    accessorKey: 'startAt',
    header: 'Эхлэх огноо',
    filterType: dataType.DATETIME,
  },
  {
    accessorKey: 'endAt',
    header: 'Дуусах огноо',
    filterType: dataType.DATETIME,
  },

  {
    accessorKey: 'active',
    header: 'Төлөв',
    cell: ({ row: { original: data } }) => {
      const now = new Date();
      const start = new Date(data.startAt);

      let _status;

      if (start > now && !data.active) {
        _status = (
          <p
            className='w-fit bg-[#EB9234] text-white text-sm rounded-full px-2'
            color='#EB9234'
          >
            Хүлээгдэж буй
          </p>
        );
      }

      _status = (
        <p
          className={[
            'w-fit text-white text-sm rounded-full px-2',
            data.active ? 'bg-[#87d068]' : 'bg-[#FF5252]',
          ].join(' ')}
        >
          {data.active ? 'Идэвхтэй' : 'Идэвхгүй'}
        </p>
      );

      return <center>{_status}</center>;
    },
  },
];
