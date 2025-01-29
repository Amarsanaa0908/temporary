'use cleint';

import { useState } from 'react';
import { Modal, Table } from '@/ui';
import { servicesC } from '@/lib/TableColumns/Admin/User/servicesC';
import { apiList, callDelete } from '@/axios/api';
import ActionService from '../Modals/Settings/ActionService';

const Services = ({ setStepDone }) => {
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

            await callDelete(`${apiList.service}/?id=${data.id}`);
            Modal.hide(id);

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <>
      <ActionService
        type={type}
        data={data}
        open={openEdit}
        setIsLoading={setIsLoading}
        setOpen={setOpenEdit}
        setStepDone={setStepDone}
      />

      <Table
        api='/service/list'
        columns={servicesC(setIsLoading)}
        loading={isLoading}
        actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default Services;
