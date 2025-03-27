'use client';

import { useState } from 'react';
import { Modal, Table } from '@/ui';
import { listC } from '@/lib/TableColumns/Branch/listC';
import { apiList, callDelete } from '@/axios/api';
import CreateBranch from '../Modals/CreateBranch';

const List = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);

  const actionsHandler = (_, data) => {
    Modal.warning({
      content: (
        <p>
          Та "<b>{data.nickname}</b>" салбарыг устгах гэж байна!
        </p>
      ),
      yesOnClick: async (id) => {
        setIsLoading(true);

        await callDelete(`${apiList.branch}/kick?id=${data.id}`);
        Modal.hide(id);

        setIsLoading(false);
      },
    });
  };

  return (
    <>
      <CreateBranch
        open={openCreate}
        setIsLoading={setIsLoading}
        setOpen={setOpenCreate}
      />

      <Table
        api='/branch/list'
        columns={listC}
        loading={isLoading}
        actions={[{ key: 'DELETE' }]}
        createHandler={() => setOpenCreate(true)}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default List;
