'use client';

import { useState } from 'react';
import { AiOutlineStop } from 'react-icons/ai';
import { Table } from '@/ui';
import { settingsC } from '@/lib/TableColumns/Admin/MassNotification/settingsC';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import MassNotifSettings from '@/components/Modals/Admin/MassNotifSettings';

const Settings = ({ title }) => {
  const { showAlert, hideAlert } = useAlert();

  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState();
  const [modalType, setModalType] = useState('');
  const [openModal, setOpenModal] = useState(false);

  const shownModalHandler = () => {
    setData();
    setModalType('нэмэх');
    setOpenModal(true);
  };

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'EDIT':
        setData(data);
        setModalType('засах');
        setOpenModal(true);
        break;

      case 'CANCEL':
        showAlert({
          content: (
            <p>
              Та "<b>{data.username}</b>" харилцагчийн эрхийг цуцлах гэж байна!
            </p>
          ),
          yesText: 'Цуцлах',
          noText: 'Хаах',
          borderColor: 'red',
          onYes: async () => {
            setIsLoading(true);

            await callDelete(`${apiList.notification}/count?id=${data.id}`);
            hideAlert();

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <AdminLayout>
      <Box
        title={title}
        noDivider
      >
        <MassNotifSettings
          data={data}
          type={modalType}
          open={openModal}
          setIsLoading={setIsLoading}
          setOpen={setOpenModal}
        />

        <Table
          api='/notification/count'
          customQuery='&sort=-createdAt'
          columns={settingsC}
          loading={isLoading}
          actions={[
            { key: 'EDIT' },
            { key: 'CANCEL', icon: <AiOutlineStop />, label: 'Цуцлах' },
          ]}
          actionsHandler={actionsHandler}
          createHandler={shownModalHandler}
        />
      </Box>
    </AdminLayout>
  );
};

export default Settings;
