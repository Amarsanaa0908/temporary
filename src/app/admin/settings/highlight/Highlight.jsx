'use client';

import { useState } from 'react';
import { AiOutlineStop } from 'react-icons/ai';
import { Table } from '@/ui';
import { highlightC } from '@/lib/TableColumns/Admin/Settings/highlightC';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import ActionHighlight from '@/components/Modals/Admin/ActionHighlight';

const Highlight = ({ title }) => {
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
              Та "
              <b>
                {data.name} {data.phone}
              </b>
              " онцлох газрыг цуцлах гэж байна!
            </p>
          ),
          borderColor: 'red',
          onYes: async () => {
            setIsLoading(true);

            await callDelete(`${apiList.highlight}?id=${data.id}`);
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
        <ActionHighlight
          data={data}
          type={modalType}
          open={openModal}
          setIsLoading={setIsLoading}
          setOpen={setOpenModal}
        />

        <Table
          api='/highlight/'
          customQuery='&sort=-startDate'
          columns={highlightC}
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

export default Highlight;
