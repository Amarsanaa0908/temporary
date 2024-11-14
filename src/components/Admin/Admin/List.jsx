'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { listC } from '@/lib/TableColumns/Admin/Admin/listC';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import CreateModal from '@/components/Modals/Admin/Admin/CreateModal';

const List = () => {
  const { setReload } = useMainContext();
  const { showAlert } = useAlert();

  const [openCreate, setOpenCreate] = useState(false);

  const actionsHandler = (_, data) => {
    showAlert({
      title: 'Анхааруулга',
      content: (
        <p>
          Та "<b>{data.username}</b>" утасны дугаартай админийг устгах гэж
          байна!
        </p>
      ),
      yesText: 'Устгах',
      noText: 'Хаах',
      borderColor: 'red',
      onYes: async () => {
        setReload(true);

        await callDelete(`${apiList.sadmin}/?id=${data.id}`);

        setReload(false);
      },
    });
  };

  return (
    <>
      <CreateModal
        open={openCreate}
        setOpen={setOpenCreate}
      />

      <Table
        api='admin/sadmin'
        columns={listC}
        actions={[{ key: 'DELETE' }]}
        actionsHandler={actionsHandler}
        createHandler={() => setOpenCreate(true)}
      />
    </>
  );
};

export default List;
