'use cleint';

import { useState } from 'react';
import { Modal, Table } from '@/ui';
import { bundleC } from '@/lib/TableColumns/Admin/User/services/bundleC';
import { apiList, callDelete } from '@/axios/api';
import ActionBundle from '@/components/Modals/Settings/ServiceList/ActionBundle';

const Bundle = () => {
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
          content: (
            <p>
              Та "<b>{data.name}</b>" үйлчилгээг устгах гэж байна!
            </p>
          ),
          yesOnClick: async (id) => {
            setIsLoading(true);

            await callDelete(`${apiList.service}/bundle?id=${data.id}`);
            Modal.hide(id);

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <>
      <ActionBundle
        type={type}
        data={data}
        open={openEdit}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        setOpen={setOpenEdit}
      />

      <Table
        api='/service/bundle'
        columns={bundleC}
        loading={isLoading}
        actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default Bundle;
