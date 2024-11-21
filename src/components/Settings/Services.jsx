'use cleint';

import { useState } from 'react';
import { Table } from '@/ui';
import { servicesC } from '@/lib/TableColumns/Admin/User/servicesC';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import EditService from '../Modals/Settings/EditService';

const Services = () => {
  const { setReload } = useMainContext();
  const { showAlert, hideAlert } = useAlert();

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
            setReload(true);

            await callDelete(`${apiList.service}/?id=${data.id}`);
            hideAlert();

            setReload(false);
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
        setOpen={setOpenEdit}
      />

      <Table
        api='/service/list'
        columns={servicesC()}
        actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default Services;
