'use client';

import { useState } from 'react';
import { LiaNotesMedicalSolid } from 'react-icons/lia';
import { Modal, Table, Textarea } from '@/ui';
import { customersC } from '@/lib/TableColumns/customersC';
import Box from '@/utils/Box';
import { apiList, callPost } from '@/axios/api';
import AdminLayout from '@/layouts/AdminLayout';

const Customers = ({ title }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [id, setID] = useState('');
  const [note, setNote] = useState('');
  const [openNote, setOpenNote] = useState('');

  const modalOnClose = () => {
    setID('');
    setNote('');

    setOpenNote(false);
  };

  const saveNoteOnClick = () => {
    setIsLoading(true);

    callPost(`${apiList.customer}/note`, { id, note }).then((res) => {
      if (res?.status) {
        modalOnClose();
      }

      setIsLoading(false);
    });
  };

  const actionsHandler = (_, data) => {
    setID(data.customerId);
    setNote(data?.notes);

    setOpenNote(true);
  };

  return (
    <AdminLayout>
      <Modal
        title='Тэмдэглэл нэмэх'
        open={openNote}
        onOK={saveNoteOnClick}
        onClose={modalOnClose}
      >
        <Textarea
          value={note}
          shownCount
          maxLength={200}
          onChange={(e) => setNote(e.target.value)}
        />
      </Modal>

      <Box
        title={title}
        noDivider
      >
        <Table
          api='/customer'
          customQuery='sort=-firstOrder'
          columns={customersC}
          loading={isLoading}
          actionHeader='Тэмдэглэл'
          actions={[
            {
              key: 'NOTE',
              icon: <LiaNotesMedicalSolid size={24} />,
              label: 'Нэмэх',
            },
          ]}
          actionsHandler={actionsHandler}
        />
      </Box>
    </AdminLayout>
  );
};

export default Customers;
