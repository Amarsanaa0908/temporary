'use client';

import { useEffect, useState } from 'react';
import { Modal, Textarea } from '@/ui';
import { apiList, callGet, callPost } from '@/axios/api';

const AddMemo = ({ orderID, type, open, setIsLoading, onClose }) => {
  const [customerID, setCustomerID] = useState('');
  const [memo, setMemo] = useState('');
  const [memoAlert, setMemoAlert] = useState(false);

  useEffect(() => {
    if (orderID && open) {
      callGet(`${apiList.order}/list?filters=[["id","${orderID}"]]`).then(
        (res) => {
          if (res?.items) {
            const data = res.items[0];

            if (type === 'customer') {
              setCustomerID(data.customerId);
              setMemo(data.customerNote);
            } else {
              setMemo(data.note);
            }
          }
        }
      );
    } else {
      setMemo('');
    }
  }, [orderID, open]);

  const saveHandler = (values) => {
    if (memo) {
      setMemoAlert(false);

      if (type === 'customer' && customerID) {
        setIsLoading(true);

        const DATA = {
          id: customerID,
          note: memo,
        };

        callPost(`${apiList.customer}/note`, DATA).then((res) => {
          if (res?.status) {
            onClose();
          }

          setIsLoading(false);
        });
      }

      if (type === 'order' && orderID) {
        setIsLoading(true);

        const DATA = {
          orderId: orderID,
          note: memo,
        };

        callPost(`${apiList.order}/note`, DATA).then((res) => {
          if (res?.status) {
            onClose();
          }

          setIsLoading(false);
        });
      }
    } else {
      setMemoAlert(true);
    }
  };

  return (
    <Modal
      title='Тэмдэглэл хийх'
      open={open}
      onOK={saveHandler}
      onClose={onClose}
    >
      <Textarea
        placeholder='Тэмдэглэл бичих'
        value={memo ?? ''}
        rows={6}
        maxLength={200}
        shownCount
        onChange={(e) => setMemo(e.target.value)}
      />

      {memoAlert && (
        <p className='text-red-500 test-sm'>Тэмдэглэлээ оруулна уу</p>
      )}
    </Modal>
  );
};

export default AddMemo;
