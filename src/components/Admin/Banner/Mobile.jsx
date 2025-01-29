'use client';

import { useState } from 'react';
import { Modal, Table } from '@/ui';
import { mobileC } from '@/lib/TableColumns/Admin/Banner/mobileC';
import { apiList, callDelete } from '@/axios/api';
import ActionApp from '@/components/Modals/Admin/Banner/ActionApp';

const Mobile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState();
  const [type, setType] = useState('');
  const [openEdit, setOpenEdit] = useState(false);

  const createHandler = () => {
    setData();
    setType('нэмэх');
    setOpenEdit(true);
  };

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'EDIT':
        setType('засах');
        setData(data);

        setOpenEdit(true);
        break;
      case 'DELETE':
        Modal.warning({
          content: 'Устгахдаа итгэлтэй байна уу?',
          yesOnClick: async (id) => {
            setIsLoading(true);

            await callDelete(`${apiList.banner}/?id=${data.id}`);
            Modal.hide(id);

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <>
      <ActionApp
        type={type}
        data={data}
        open={openEdit}
        setIsLoading={setIsLoading}
        setOpen={setOpenEdit}
      />

      <Table
        api='/admin/banner/app'
        customQuery='&sort=-startDate,sortOrder'
        columns={mobileC}
        loading={isLoading}
        actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
        noPagination
      />
    </>
  );
};

export default Mobile;
