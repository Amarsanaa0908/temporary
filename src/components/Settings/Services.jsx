'use cleint';

import { useState } from 'react';
import { Table } from '@/ui';
import { servicesC } from '@/lib/TableColumns/Admin/User/servicesC';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import EditService from '../Modals/Settings/EditService';

const Services = () => {
  const { showAlert, hideAlert } = useAlert();

  const [isLoading, setIsLoading] = useState(false);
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
          content: (
            <p>
              Та "<b>{data.name}</b>" үйлчилгээг устгах гэж байна!
            </p>
          ),
          onYes: async () => {
            setIsLoading(true);

            await callDelete(`${apiList.service}/?id=${data.id}`);
            hideAlert();

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <>
      <EditService
        type={type}
        data={data}
        open={openEdit}
        setIsLoading={setIsLoading}
        setOpen={setOpenEdit}
      />

      <Table
        api='/service/list'
        columns={servicesC()}
        loading={isLoading}
        actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default Services;
