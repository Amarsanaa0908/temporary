import { dataType } from '@/lib/constants';
import { formatAmount, getIfEmpty } from '@/lib/helper';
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

export const listC = (setIsLoading) => {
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

        // await callPatch(`${apiList.service}/`, {
        //   id,
        //   isActive: checked,
        // });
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
      accessorKey: 'price',
      header: 'Үндсэн төлбөр',
      filterType: dataType.AMOUNT,
    },
    {
      accessorKey: 'compare_price',
      header: 'Хямдарсан төлбөр',
      filterType: dataType.AMOUNT,
    },
    {
      accessorKey: 'pre_payment',
      header: 'Урьдчилгаа',
      filterLabel: 'Урьдчилгаа төлбөр',
      shownSort: false,
      cell: ({ getValue }) => (
        <center>
          {parseInt(getValue()) > 0 ? (
            formatAmount(getValue()).formatted
          ) : (
            <p className='w-fit bg-black text-white text-sm rounded-full px-2'>
              Байхгүй
            </p>
          )}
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
