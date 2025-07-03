import { dataType } from '@/lib/constants';
import { getIfEmpty } from '@/lib/helper';
import { Tooltip } from '@/ui';

const getContent = (str) => {
  const maxLength = 24;

  return String(str).length > maxLength ? (
    <Tooltip
      placement='top'
      content={str}
    >
      <p className='w-[200px] whitespace-nowrap overflow-hidden truncate'>
        {String(str).slice(0, maxLength)}
      </p>
    </Tooltip>
  ) : (
    str
  );
};

export const bundleC = [
  {
    accessorKey: 'name',
    header: 'Багцын нэр',
  },
  {
    accessorKey: 'services',
    header: 'Үйлчилгээнүүд',
    enableColumnFilter: false,
    shownSort: false,
    cell: ({ getValue }) => {
      const services = getValue();

      return (
        <ul className='flex gap-1 text-sm'>
          <li className='bg-primary/20 text-primary px-[6px] rounded-full'>
            {services[0]?.name}
          </li>

          {services[1]?.name && (
            <li className='bg-primary/20 text-primary px-[6px] rounded-full'>
              {services[1].name}
            </li>
          )}

          {services?.length > 2 && (
            <Tooltip
              placement='top'
              content={
                <ul className='flex flex-col items-center gap-2 text-sm'>
                  {services.slice(2).map((service) => (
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
    accessorKey: 'comparePrice',
    header: 'Төлбөр',
    filterType: dataType.AMOUNT,
  },
  {
    accessorKey: 'price',
    header: 'Хямдарсан төлбөр',
    filterType: dataType.AMOUNT,
  },
  {
    accessorKey: 'memo',
    header: 'Тайлбар',
    shownSort: false,
    cell: ({ getValue }) => (
      <center>{getIfEmpty(getValue(), true) && getContent(getValue())}</center>
    ),
  },
  {
    accessorKey: 'endDate',
    header: 'Дуусах хугацаа',
    filterType: dataType.DATE,
    optionAPI: `ref?filters=[["parent_code", "SERVICE_DURATION"]]`,
  },
];
