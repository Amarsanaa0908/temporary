'use client';

import { useState } from 'react';
import { FaRegSquareCheck } from 'react-icons/fa6';
import Modal from 'react-minimal-modal';
import { Table } from '@/ui';
import { payLogC } from '@/lib/TableColumns/Admin/Transactions/payLogC';
import { useMainContext } from '@/context/MainContext';

const PayLog = () => {
  const { setReload } = useMainContext();

  const [id, setID] = useState('');
  const [confID, setConfID] = useState();
  const [openCofirm, setOpenConfirm] = useState(false);
  const [shownAlert, setShownAlert] = useState(false);

  const actionsHandler = (_, data) => {
    setConfID(data.id);
    setOpenConfirm(true);
  };

  const closeHandler = () => {
    setID('');
    setOpenConfirm(false);
  };

  const confirmOnClick = () => {
    if (id) {
      setShownAlert(false);

      setReload(true);

      callPost('/admin/payment', { confId: confID, id }).then((res) => {
        if (res?.status) {
          setOpenConfirm(false);
        }

        setReload(false);
      });
    } else {
      setShownAlert(true);
    }
  };

  return (
    <>
      <Modal
        width={400}
        title='Батлах'
        open={openCofirm}
        onClose={closeHandler}
      >
        <div className='flex flex-col items-center gap-4'>
          <div className='w-full flex flex-col'>
            <input
              className='w-full'
              placeholder='ID'
              value={id}
              onChange={(e) => setID(e.target.value)}
            />
            {shownAlert && (
              <p className='text-red-500 text-sm ml-1'>ID-гаа оруулна уу</p>
            )}
          </div>

          <button
            className='w-full'
            onClick={confirmOnClick}
          >
            Батлах
          </button>
        </div>
      </Modal>

      <Table
        api='/admin/payment/log'
        customQuery='&sort=-date'
        columns={payLogC}
        actions={[
          {
            key: 'CONFIRM',
            icon: <FaRegSquareCheck color='green' />,
            label: 'Батлах',
          },
        ]}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default PayLog;
