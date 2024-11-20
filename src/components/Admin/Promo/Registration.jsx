'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { registrationC } from '@/lib/TableColumns/Admin/Promo/registrationC';
import { apiList, callDelete } from '@/axios/api';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import EditRegistration from '@/components/Modals/Admin/Promo/EditRegistration';

const Registration = () => {
  const { setReload } = useMainContext();
  const { showAlert } = useAlert();

  const [type, setType] = useState('');
  const [data, setData] = useState();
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
              Та "<b>{data.promoCode}</b>" промо кодыг устгах гэж байна!
            </p>
          ),
          onYes: async () => {
            setReload(true);

            await callDelete(`${apiList.promo}?id=${data.id}`);

            setReload(false);
          },
        });
        break;
      default:
        return null;
    }
  };

  return (
    <>
      <EditRegistration
        type={type}
        data={data}
        open={openEdit}
        setOpen={setOpenEdit}
      />

      <Table
        api='/promo/'
        customQuery='&sort=-createdAt'
        columns={registrationC}
        actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default Registration;
