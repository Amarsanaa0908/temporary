'use client';

import { useEffect, useState } from 'react';
import { Modal, Select } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { apiList, callGet, callPost } from '@/axios/api';

const AssignModal = ({ userID, open, setOpen }) => {
  const { setReload } = useMainContext();

  const [data, setData] = useState([]);
  const [selected, setSelected] = useState();
  const [shownAlert, setShownAlert] = useState(false);

  useEffect(() => {
    if (open) {
      callGet(`${apiList.contact}/admin`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const _options = items.map((item) => ({
            value: item.id,
            label: item.username,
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

      callPost(`${apiList.contact}/assign`, {
        id: userID,
        userId: selected,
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
      width={400}
      title='Хариуцсан ажилтан хадгалах'
      open={open}
      onOK={saveOnClick}
      onClose={onClose}
    >
      <span className='w-full flex flex-col'>
        <Select
          options={data}
          value={selected}
          onChange={(opt) => setSelected(opt.value)}
        />

        {shownAlert && (
          <p className='text-red-500 text-sm ml-1'>Ажилтанаа сонгоно уу</p>
        )}
      </span>
    </Modal>
  );
};
export default AssignModal;
