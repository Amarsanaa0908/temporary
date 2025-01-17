'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { registrationC } from '@/lib/TableColumns/Admin/Promo/registrationC';
import { apiList, callDelete } from '@/axios/api';
import { useAlert } from '@/context/AlertContext';
import CreatePromo from '@/components/Modals/Admin/Promo/CreatePromo';
import EditPromo from '@/components/Modals/Admin/Promo/EditPromo';

const Registration = () => {
  const { showAlert } = useAlert();

  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState();
  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'EDIT':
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
      <CreatePromo
        open={openCreate}
        setIsLoading={setIsLoading}
        setOpen={setOpenCreate}
      />

      <EditPromo
        open={openEdit}
        data={data}
        setIsLoading={setIsLoading}
        setOpen={setOpenEdit}
      />

      <Table
        api='/promo/'
        customQuery='&sort=-startDate'
        columns={registrationC}
        loading={isLoading}
        actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
        createHandler={() => setOpenCreate(true)}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default Registration;
