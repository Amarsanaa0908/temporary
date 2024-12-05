'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { mobileC } from '@/lib/TableColumns/Admin/Banner/mobileC';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import ActionApp from '@/components/Modals/Admin/Banner/ActionApp';

const Mobile = () => {
  const { showAlert } = useAlert();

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
        showAlert({
          content: 'Баннерыг устгахдаа итгэлтэй байна уу?',
          onYes: async () => {
            setIsLoading(true);

            await callDelete(`${apiList.banner}/?id=${data.id}`);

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
