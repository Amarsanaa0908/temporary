import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { dataType } from '@/lib/constants';
import { getIfEmpty } from '@/lib/helper';
import { Switch, Tooltip } from '@/ui';
import { apiList, callPatch } from '@/axios/api';

export const servicesC = () => {
  const { setReload } = useMainContext();
  const { showAlert, hideAlert } = useAlert();

  const handleSwitchChange = (id, name, checked) => {
    let type = 'идэвхгүй';

    if (checked) {
      type = 'идэвхтэй';
    }

    showAlert({
      content: (
        <p>
          Та "<b>{name}</b>" үйлчилгээг {type} болгох гэж байна!
        </p>
      ),
      onYes: async () => {
        setReload(true);

        await callPatch(`${apiList.service}/`, {
          id,
          isActive: checked,
        });
        hideAlert();

        setReload(false);
      },
    });
  };

  return [
    {
      accessorKey: 'name',
      header: 'Үйлчилгээний нэр',
    },
    {
      accessorKey: 'category',
      accessorFilterKey: 'category_code',
      header: 'Ангилал',
      filterType: dataType.SELECT,
      optionAPI: 'ref?filters=[["parent_code", "SERVICE_CATEGORY"]]',
    },
    {
      accessorKey: 'sub_category_code',
      header: 'Дэд ангилал',
      parentCell: 'category_code',
      hideFromTable: true,
      filterType: dataType.SELECT,
    },
    {
      accessorKey: 'price',
      header: 'Төлбөр',
      filterType: dataType.AMOUNT,
    },
    {
      accessorKey: 'duration',
      accessorFilterKey: 'duration_code',
      header: 'Хугацаа',
      filterType: dataType.SELECT,
      optionAPI: `ref?filters=[["parent_code", "SERVICE_DURATION"]]`,
    },
    {
      accessorKey: 'memo',
      header: 'Үйлчилгээний санамж',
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
      accessorKey: 'description',
      header: 'Тайлбар',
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
      accessorKey: 'is_active',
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
      cell: ({ row: { original: data } }) => (
        <center>
          <Switch
            checked={data.is_active}
            onChange={(checked) =>
              handleSwitchChange(data.id, data.name, checked)
            }
          />
        </center>
      ),
    },
  ];
};
