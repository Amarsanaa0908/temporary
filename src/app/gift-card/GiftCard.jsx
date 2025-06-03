'use client';

import { useState } from 'react';
import Box from '@/utils/Box';
import { Modal, Table } from '@/ui';
import { giftCardC } from '@/lib/TableColumns/giftCardC';
import { formatAmount } from '@/lib/helper';
import AdminLayout from '@/layouts/AdminLayout';
import GiftCardAction from '@/components/Modals/GiftCard/GiftCardAction';
import { apiList, callDelete } from '@/axios/api';

const GiftCard = ({ title }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState();
  const [type, setType] = useState('');
  const [openEdit, setOpenAction] = useState(false);

  const createHandler = () => {
    setData();
    setType('нэмэх');
    setOpenAction(true);
  };

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'EDIT':
        setType('засах');
        setData(data);
        setOpenAction(true);
        break;

      case 'DELETE':
        Modal.warning({
          content: (
            <p className='text-gray-500 text-sm'>
              Та <b>{formatAmount(data.value).formatted}</b> үнэтэй бэлгийн
              картыг устгах гэж байна!
            </p>
          ),
          yesOnClick: async (id) => {
            setIsLoading(true);

            await callDelete(`${apiList.service}/gift?id=${data.id}`);
            Modal.hide(id);

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <AdminLayout>
      <GiftCardAction
        type={type}
        data={data}
        open={openEdit}
        setIsLoading={setIsLoading}
        setOpen={setOpenAction}
      />

      <Box
        title={title}
        noDivider
      >
        <ul className='grid lg:grid-cols-3 gap-3 mb-4.5'>
          <li>
            <p className='text-gray-500 text-sm'>
              Шинээр үүсгэсэн (Сүүлийн 30 хоног)
            </p>
            <b className='text-xl'>{formatAmount('1000000').formatted}</b>
          </li>

          <li>
            <p className='text-gray-500 text-sm'>
              Ашиглагдсан (Сүүлийн 30 хоног)
            </p>
            <b className='text-xl'>{formatAmount('360000').formatted}</b>
          </li>

          <li>
            <p className='text-gray-500 text-sm'>
              Ашиглагдаагүй үлдэгдэл (Бүх цаг үеийн)
            </p>
            <b className='text-xl'>{formatAmount('640000').formatted}</b>
          </li>
        </ul>

        <Table
          api='/gift'
          customQuery='sort=-createdAt'
          columns={giftCardC(setIsLoading)}
          loading={isLoading}
          actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
          actionsHandler={actionsHandler}
          createHandler={createHandler}
        />
      </Box>
    </AdminLayout>
  );
};

export default GiftCard;
