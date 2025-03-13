import { dataType } from '@/lib/constants';
import { getIfEmpty } from '@/lib/helper';
import { Modal, Switch, Tooltip } from '@/ui';
import { apiList, callPatch } from '@/axios/api';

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

export const servicesC = (setIsLoading) => {
  const handleSwitchChange = (id, name, checked) => {
    let type = 'идэвхгүй';

    if (checked) {
      type = 'идэвхтэй';
    }

    Modal.warning({
      width: 520,
      content: (
        <p>
          Та "<b>{name}</b>" үйлчилгээг {type} болгох гэж байна!
        </p>
      ),
      yesOnClick: async (_id) => {
        setIsLoading(true);

        await callPatch(`${apiList.service}/`, {
          id,
          isActive: checked,
        });
        Modal.hide(_id);

        setIsLoading(false);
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
      shownSort: false,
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
      shownSort: false,
      cell: ({ getValue }) => (
        <center>
          {getIfEmpty(getValue(), true) && getContent(getValue())}
        </center>
      ),
    },
    {
      accessorKey: 'description',
      header: 'Тайлбар',
      shownSort: false,
      cell: ({ getValue }) => (
        <center>
          {getIfEmpty(getValue(), true) && getContent(getValue())}
        </center>
      ),
    },
    {
      accessorKey: 'is_pre_payment',
      header: 'Урьдчилгаатай',
      filterLabel: 'Урьдчилгаатай эсэх',
      filterType: dataType.SELECT,
      shownSort: false,
      optionItems: [
        {
          value: 'true',
          label: 'Тийм',
        },
        {
          value: 'false',
          label: 'Үгүй',
        },
      ],
      cell: ({ getValue }) => (
        <center>
          <p className={getValue() ? '' : 'text-primary'}>
            {getValue() ? 'Тийм' : 'Үгүй'}
          </p>
        </center>
      ),
    },
    {
      accessorKey: 'is_active',
      header: 'Төлөв',
      filterType: dataType.SELECT,
      shownSort: false,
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
              handleSwitchChange(data.id, data.name, !checked)
            }
          />
        </center>
      ),
    },
  ];
};
