'use client';

import { useState } from 'react';
import {
  FaRegClipboard,
  FaRegCommentDots,
  FaRegUserCircle,
} from 'react-icons/fa';
import { Table } from '@/ui';
import { contactReqC } from '@/lib/TableColumns/Admin/contactReqC';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import AssignModal from '@/components/Modals/Admin/ContactReq/AssignModal';
import ResultModal from '@/components/Modals/Admin/ContactReq/ResultModal';
import StatusModal from '@/components/Modals/Admin/ContactReq/StatusModal';

const ContactReq = ({ title }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [userID, setUserID] = useState();
  const [openAssignModal, setOpenAssignModal] = useState(false);
  const [openResultModal, setOpenResultModal] = useState(false);
  const [openStatusModal, setOpenStatusModal] = useState(false);

  const actionsHandler = (key, data) => {
    setUserID(data.id);

    switch (key) {
      case 'ASSIGN':
        setOpenAssignModal(true);
        break;
      case 'RESULT':
        setOpenResultModal(true);
        break;
      case 'STATUS':
        setOpenStatusModal(true);
        break;
    }
  };

  return (
    <AdminLayout>
      <Box
        title={title}
        noDivider
      >
        <AssignModal
          userID={userID}
          open={openAssignModal}
          setIsLoading={setIsLoading}
          setOpen={setOpenAssignModal}
        />

        <ResultModal
          userID={userID}
          open={openResultModal}
          setIsLoading={setIsLoading}
          setOpen={setOpenResultModal}
        />

        <StatusModal
          userID={userID}
          open={openStatusModal}
          setIsLoading={setIsLoading}
          setOpen={setOpenStatusModal}
        />

        <Table
          api='/contact/req/list'
          columns={contactReqC}
          loading={isLoading}
          actionHeader='Хадгалах'
          actions={[
            {
              key: 'ASSIGN',
              icon: <FaRegUserCircle />,
              label: 'Хариуцсан ажилтан',
            },
            {
              key: 'RESULT',
              icon: <FaRegClipboard />,
              label: 'Үр дүн',
            },
            {
              key: 'STATUS',
              icon: <FaRegCommentDots />,
              label: 'Мэдээлэл өгсөн эсэх',
            },
          ]}
          actionsHandler={actionsHandler}
        />
      </Box>
    </AdminLayout>
  );
};

export default ContactReq;
