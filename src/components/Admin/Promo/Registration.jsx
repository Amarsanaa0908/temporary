'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { registrationC } from '@/lib/TableColumns/Admin/Promo/registrationC';
import { apiList, callDelete } from '@/axios/api';
import { useAlert } from '@/context/AlertContext';
import EditRegistration from '@/components/Modals/Admin/Promo/EditRegistration';

const Registration = () => {
  const { showAlert } = useAlert();

  const [isLoading, setIsLoading] = useState(false);
  const [type, setType] = useState('');
  const [data, setData] = useState();
  const [openEdit, setOpenEdit] = useState(false);

  const createHandler = () => {
    setData();
    setType('нэмэх');
    setOpenEdit(true);
  };

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'EDIT':
        setData(data);
        setType('засах');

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
            setIsLoading(true);

            await callDelete(`${apiList.promo}?id=${data.id}`);

            setIsLoading(false);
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
        setIsLoading={setIsLoading}
        setOpen={setOpenEdit}
      />

      <Table
        api='/promo/'
        customQuery='&sort=-createdAt'
        columns={registrationC}
        loading={isLoading}
        actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default Registration;
