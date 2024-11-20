'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { mobileC } from '@/lib/TableColumns/Admin/Banner/mobileC';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import EditMobile from '@/components/Modals/Admin/Banner/EditMobile';

const Mobile = () => {
  const { setReload } = useMainContext();
  const { showAlert } = useAlert();

  const [data, setData] = useState();
  const [type, setType] = useState('');
  const [openEdit, setOpenEdit] = useState(false);

  const createHandler = () => {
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
            setReload(true);

            await callDelete(`${apiList.banner}/?id=${data.id}`);

            setReload(false);
          },
        });
        break;
    }
  };

  return (
    <>
      <EditMobile
        type={type}
        data={data}
        open={openEdit}
        setOpen={setOpenEdit}
      />

      <Table
        api='/banner/'
        customQuery='&sort=-startDate,sortOrder'
        columns={mobileC}
        actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
        noPagination
      />
    </>
  );
};

export default Mobile;
