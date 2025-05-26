import { dataType } from '../constants';
import { formatAmount } from '../helper';
import { Modal, Switch } from '@/ui';
import { apiList, callPatch } from '@/axios/api';

export const giftCardC = (setIsLoading) => {
  const handleSwitchChange = (data, checked) => {
    let type = 'идэвхгүй';

    if (checked) {
      type = 'идэвхтэй';
    }

    Modal.warning({
      width: 520,
      content: (
        <p>
          Та <b>{formatAmount(data.value).formatted}</b> үнэтэй бэлгийн картыг
          <b> {type}</b> болгох гэж байна!
        </p>
      ),
      yesOnClick: async (_id) => {
        setIsLoading(true);

        await callPatch(`${apiList.service}/gift?id=${data.id}`);
        Modal.hide(_id);

        setIsLoading(false);
      },
    });
  };

  return [
    {
      accessorKey: 'value',
      header: 'Төлбөр',
      filterType: dataType.AMOUNT,
    },
    {
      accessorKey: 'createdAt',
      header: 'Эхлэх хугацаа',
      filterType: dataType.DATE,
    },
    {
      accessorKey: 'expireAt',
      header: 'Дуусах хугацаа',
      filterType: dataType.DATE,
    },
    {
      accessorKey: 'isActive',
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
            checked={data.isActive}
            onChange={(checked) => handleSwitchChange(data, !checked)}
          />
        </center>
      ),
    },
  ];
};
