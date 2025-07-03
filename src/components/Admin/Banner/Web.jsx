'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { webC } from '@/lib/TableColumns/Admin/Banner/webC';
import EditWeb from '@/components/Modals/Admin/Banner/EditWeb';

const Web = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [code, setCode] = useState('');
  const [banner, setBanner] = useState('');
  const [openEdit, setOpenEdit] = useState(false);

  const actionsHandler = (_, data) => {
    setCode(data.code);

    if (data?.image) {
      setBanner(data.image);
    }

    setOpenEdit(true);
  };

  return (
    <>
      <EditWeb
        code={code}
        banner={banner}
        open={openEdit}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        setOpen={setOpenEdit}
      />

      <Table
        api='/admin/banner/web'
        customQuery='&filters=["parent", "WEB"]&sort=sort_order'
        columns={webC}
        loading={isLoading}
        actions={[{ key: 'EDIT' }]}
        actionsHandler={actionsHandler}
        noFilter
        noPagination
      />
    </>
  );
};

export default Web;
