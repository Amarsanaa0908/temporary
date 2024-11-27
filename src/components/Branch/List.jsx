'use client';

import { useState } from 'react';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import { Table } from '@/ui';
import { listC } from '@/lib/TableColumns/branch/listC';
import CreateBranch from '../Modals/CreateBranch';

const List = () => {
  const { showAlert, hideAlert } = useAlert();

  const [isLoading, setIsLoading] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);

  const actionsHandler = (_, data) => {
    showAlert({
      content: (
        <p>
          Та "<b>{data.nickname}</b>" салбарыг устгах гэж байна!
        </p>
      ),
      yesText: 'Устгах',
      noText: 'Хаах',
      borderColor: 'red',
      onYes: async () => {
        setIsLoading(true);

        await callDelete(`${apiList.branch}/kick?id=${data.id}`);
        hideAlert();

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
