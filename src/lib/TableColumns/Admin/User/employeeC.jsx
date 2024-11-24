import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { dataType } from '@/lib/constants';
import { getIfEmpty } from '@/lib/helper';
import { Switch, Tooltip } from '@/ui';
import { apiList, callPut } from '@/axios/api';

export const employeeC = () => {
  const { setReload } = useMainContext();
  const { showAlert, hideAlert } = useAlert();

  const handleSwitchChange = (id, nickname, checked) => {
    let type = 'идэвхгүй';

    if (checked) {
      type = 'идэвхтэй';
    }

    showAlert({
      content: (
        <p>
          Та "<b>{nickname}</b>" ажилтанг {type} болгох гэж байна!
        </p>
      ),
      onYes: async () => {
        setReload(true);

        await callPut(`${apiList.employee}/?id=${id}`);
        hideAlert();

        setReload(false);
      },
    });
  };

  return [
    {
      accessorKey: 'nickname',
      header: 'Ажилтны нэр',
    },
    {
      accessorKey: 'phoneNumber',
      header: 'Утас',
      filterLabel: 'Утасны дугаар',
    },
    {
      accessorKey: 'profession',
      header: 'Мэргэжил',
      enableColumnFilter: false,
    },
    {
      accessorKey: 'services',
      header: 'Үйлчилгээ',
      enableColumnFilter: false,
      cell: ({ getValue }) => {
        const _services = getValue();

        return (
          <ul className='flex gap-1 text-sm'>
            <li className='bg-primary/20 text-primary px-[6px] rounded-full'>
              {_services[0].name}
            </li>

            <li className='bg-primary/20 text-primary px-[6px] rounded-full'>
              {_services[1].name}
            </li>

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
                        {service.name}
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
      accessorKey: 'experienceYear',
      header: 'Туршлага',
      cell: ({ getValue }) =>
        getIfEmpty(getValue(), true) && `${getIfEmpty(getValue())} жил`,
    },
    {
      accessorKey: 'introduction',
      header: 'Танилцуулга',
      cell: ({ getValue }) => (
        <center>
          <Tooltip
            placement='top'
            content={getValue()}
          >
            <p className='w-[200px] whitespace-nowrap overflow-hidden truncate'>
              {getIfEmpty(getValue(), true)}
            </p>
          </Tooltip>
        </center>
      ),
    },
    {
      accessorKey: 'active',
      header: 'Төлөв',
      filterType: dataType.SELECT,
      optionItems: [
        {
          value: 'true',
          label: 'Идэвхтэй',
        },
        {
          value: 'false',
          label: 'Идэвхгүй',
        },
      ],
      cell: ({ row: { original: data }, getValue }) => (
        <center>
          <Switch
            checked={getValue()}
            onChange={(checked) =>
              handleSwitchChange(data.id, data.nickname, checked)
            }
          />
        </center>
      ),
    },
  ];
};
