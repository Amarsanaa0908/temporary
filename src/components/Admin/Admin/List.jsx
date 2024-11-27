'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { listC } from '@/lib/TableColumns/Admin/Admin/listC';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import CreateModal from '@/components/Modals/Admin/Admin/CreateModal';

const List = () => {
  const { showAlert } = useAlert();

  const [isLoading, setIsLoading] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);

  const actionsHandler = (_, data) => {
    showAlert({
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
        setIsLoading(true);

        await callDelete(`${apiList.sadmin}/?id=${data.id}`);

        setIsLoading(false);
      },
    });
  };

  return (
    <>
      <CreateModal
        open={openCreate}
        setIsLoading={setIsLoading}
        setOpen={setOpenCreate}
      />

      <Table
        api='admin/sadmin'
        columns={listC}
        loading={isLoading}
        actions={[{ key: 'DELETE' }]}
        actionsHandler={actionsHandler}
        createHandler={() => setOpenCreate(true)}
      />
    </>
  );
};

export default List;
