import moment from 'moment';
import { Photo, Tooltip } from '@/ui';

export const calendarC = [
  {
    accessorKey: 'customerName',
    header: 'Захиалагчийн нэр',
    cell: ({ row: { original: data } }) => (
      <center>{`${data.customerName ? data.customerName + ',' : ''} ${
        data.customerPhoneNumber
      }`}</center>
    ),
  },
  {
    accessorKey: 'since',
    header: 'Цаг',
    cell: ({ row: { original: data } }) => (
      <center className='whitespace-nowrap'>
        {moment(data.since).format('HH:mm') +
          ' - ' +
          moment(data.till).format('HH:mm')}
      </center>
    ),
  },
  {
    accessorKey: 'services',
    header: 'Үйлчилгээ',
    cell: ({ getValue }) => {
      const _services = getValue();

      return (
        <ul className='flex gap-1 text-sm'>
          <li className='bg-primary/20 text-primary px-[6px] rounded-full'>
            {_services[0]?.name}
          </li>

          {_services[1]?.name && (
            <li className='bg-primary/20 text-primary px-[6px] rounded-full'>
              {_services[1].name}
            </li>
          )}

          {_services?.length > 2 && (
            <Tooltip
              placement='top'
              content={
                <ul className='flex flex-col items-center gap-2 text-sm'>
                  {_services.slice(2).map((service) => (
                    <li
                      key={service.id}
                      className='bg-primary/20 text-primary px-[6px] rounded-full'
                    >
                      {service?.name}
                    </li>
                  ))}
                </ul>
              }
            >
              <li className='bg-primary/20 text-primary px-2 rounded-full'>
                ...
              </li>
            </Tooltip>
          )}
        </ul>
      );
    },
  },
  {
    accessorKey: 'employeeName',
    header: 'Ажилтан',
    cell: ({ row: { original: data } }) => (
      <div className='flex items-center gap-3'>
        <Photo
          width={36}
          height={36}
          image={data?.profileImg}
          rounded
          defaultImage='/images/default_avatar.svg'
        />

        <div>
          <b className='font-semibold'>{data?.employeeName}</b>
          <p className='text-sm'>{data?.profession}</p>
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'statusName',
    header: 'Төлөв',
  },
];
