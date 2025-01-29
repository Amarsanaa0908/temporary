'use client';

import { useState } from 'react';
import { Modal, Table } from '@/ui';
import { listC } from '@/lib/TableColumns/Admin/Admin/listC';
import { apiList, callDelete } from '@/axios/api';
import CreateModal from '@/components/Modals/Admin/Admin/CreateModal';

const List = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);

  const actionsHandler = (_, data) => {
    Modal.warning({
      content: (
        <p>
          Та "<b>{data.username}</b>" утасны дугаартай админийг устгах гэж
          байна!
        </p>
      ),
      yesOnClick: async (id) => {
        setIsLoading(true);

        await callDelete(`${apiList.sadmin}/?id=${data.id}`);
        Modal.hide(id);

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
