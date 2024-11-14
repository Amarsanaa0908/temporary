'use client';

import { useState } from 'react';
import { FaRegSquareCheck, FaRegRectangleXmark } from 'react-icons/fa6';
import { Table } from '@/ui';
import { reviewC } from '@/lib/TableColumns/Admin/MassNotification/reviewC';
import AdminLayout from '@/layouts/AdminLayout';
import Box from '@/utils/Box';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { apiList, callPatch } from '@/axios/api';
import Modal from 'react-minimal-modal';

const Review = ({ title }) => {
  const { setReload } = useMainContext();
  const { showAlert, hideAlert } = useAlert();

  const [rejectingID, setRejectingID] = useState('');
  const [openReason, setOpenReason] = useState(false);
  const [reason, setReason] = useState('');
  const [reasonAlert, setReasonAlert] = useState(false);

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'APPROVE':
        showAlert({
          width: 400,
          content: 'Та зөвшөөрөхдөө итгэлтэй байна уу?',
          onYes: async () => {
            setReload(true);

            const DATA = { id: data.id, approved: true };
            await callPatch(`${apiList.notification}/review`, DATA);

            setReload(false);
          },
        });
        break;

      case 'REJECT':
        showAlert({
          width: 400,
          content: 'Та татгалзахдаа итгэлтэй байна уу?',
          onYes: () => {
            setRejectingID(data.id);
            setOpenReason(true);

            hideAlert();
          },
        });
        break;
    }
  };

  const onClose = () => {
    setReasonAlert(false);
    setOpenReason(false);
  };

  const saveOnClick = () => {
    setReload(true);

    const DATA = {
      id: rejectingID,
      approved: false,
      reason: reason,
    };

    callPatch(`${apiList.notification}/review`, DATA).then((res) => {
      if (res?.status) {
        setReload(false);
        onClose();
      }
    });
  };

  return (
    <AdminLayout>
      <Box
        title={title}
        noDivider
      >
        <Modal
          title='Татгалзах шалтгаан'
          open={openReason}
          onClose={onClose}
        >
          <div className='flex flex-col gap-4'>
            <span className='flex flex-col'>
              <textarea
                className='w-full'
                value={reason}
                rows={6}
                onChange={(e) => setReason(e.target.value)}
              />
              {reasonAlert && (
                <p className='text-red-500 test-sm'>Шалтгаанаа оруулна уу</p>
              )}
            </span>

            <button
              className='w-full'
              onClick={saveOnClick}
            >
              Илгээх
            </button>
          </div>
        </Modal>

        <Table
          api='/notification/review'
          customQuery='&sort=-createdAt'
          columns={reviewC}
          actions={[
            {
              key: 'APPROVE',
              icon: <FaRegSquareCheck color='green' />,
              label: 'Зөвшөөрөх',
            },
            {
              key: 'REJECT',
              icon: <FaRegRectangleXmark color='red' />,
              label: 'Татгалзах',
            },
          ]}
          actionsHandler={actionsHandler}
        />
      </Box>
    </AdminLayout>
  );
};

export default Review;
