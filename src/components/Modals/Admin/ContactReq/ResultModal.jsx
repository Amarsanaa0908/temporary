'use client';

import { useEffect, useState } from 'react';
import Modal from 'react-minimal-modal';
import { Select } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { apiList, callGet, callPatch } from '@/axios/api';

const ResultModal = ({ userID, open, setOpen }) => {
  const { setReload } = useMainContext();

  const [data, setData] = useState([]);
  const [selected, setSelected] = useState();
  const [shownAlert, setShownAlert] = useState(false);

  useEffect(() => {
    if (open) {
      callGet(
        `${apiList.ref}filters=["parent_code","CONTACT_RES_STATUS"]`
      ).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const _options = items.map((item) => ({
            value: item.code,
            label: item.name,
          }));

          setData(_options);
        }
      });
    }
  }, [open]);

  const onClose = () => {
    setOpen(false);

    setSelected();
    setShownAlert(false);
  };

  const saveOnClick = () => {
    if (userID && selected) {
      setReload(true);

      callPatch(`${apiList.contact}/result/status`, {
        id: userID,
        status: selected,
      }).then((res) => {
        if (res.status) {
          onClose();

          setReload(false);
        }
      });
    } else {
      setShownAlert(true);
    }
  };

  return (
    <Modal
      className='overflow-visible'
      width={400}
      title='Үр дүн хадгалах'
      open={open}
      onClose={onClose}
    >
      <div className='flex flex-col gap-4'>
        <div className='w-full flex flex-col'>
          <Select
            options={data}
            value={selected}
            onChange={(opt) => setSelected(opt.value)}
          />

          {shownAlert && (
            <p className='text-red-500 text-sm ml-1'>Үр дүнгээ сонгоно уу</p>
          )}
        </div>

        <button
          className='w-full'
          onClick={saveOnClick}
        >
          Хадгалах
        </button>
      </div>
    </Modal>
  );
};
export default ResultModal;
