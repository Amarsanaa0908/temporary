'use client';

import { useState } from 'react';
import { getIfEmpty } from '@/lib/helper';
import { FormElement, Modal } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { callPost } from '@/axios/api';

const ConfirmNewPhone = ({ newPhoneNumber, open, setOpen }) => {
  const { setReload, fecthUserInfo } = useMainContext();

  const [code, setCode] = useState('');

  const saveOnClick = () => {
    setReload(true);

    callPost('/phone/new/confirm', {
      code: code,
    }).then((res) => {
      if (res.status) {
        fecthUserInfo();
        setOpen(false);
      }

      setReload(false);
    });
  };

  return (
    <Modal
      title='Шинэ утасны дугаар баталгаажуулах'
      open={open}
      enableForm
      noCloseIcon
      onCancel={() => setOpen(false)}
      onOK={saveOnClick}
    >
      <FormElement
        label='Шинэ утасны дугаар'
        hideAsterisk
      >
        <div className='w-full flex flex-col items-end'>
          <p className='w-full bg-gray-400/20 text-sm rounded-lg p-2'>
            {getIfEmpty(newPhoneNumber)}
          </p>
        </div>
      </FormElement>

      <FormElement label='Баталгаажуулах код'>
        <input
          className='w-full no_arrow'
          type='number'
          onChange={(e) => setCode(e.target.value)}
        />
      </FormElement>
    </Modal>
  );
};

export default ConfirmNewPhone;
