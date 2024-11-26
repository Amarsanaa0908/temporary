'use client';

import { useState } from 'react';
import { Modal, Tabs } from '@/ui';
import Amount from '@/components/Admin/Package/Amount';
import Sale from '@/components/Admin/Package/Sale';

const Setting = ({ selectedPack, open, setOpen }) => {
  const TAB_DATAS = [
    {
      title: 'Үнэ',
      content: (
        <Amount
          amount={selectedPack.amt}
          setOpen={setOpen}
        />
      ),
    },
    {
      title: 'Хямдрал',
      content: (
        <Sale
          amount={selectedPack.amt}
          setOpen={setOpen}
        />
      ),
    },
  ];

  return (
    <Modal
      title='Багц тохируулах'
      open={open}
      onClose={() => setOpen(false)}
    >
      <Tabs tabs={TAB_DATAS} />
    </Modal>
  );
};

export default Setting;
