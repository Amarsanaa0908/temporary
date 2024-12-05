'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { activationC } from '@/lib/TableColumns/Admin/Promo/activationC';
import ActivatePromo from '@/components/Modals/Admin/Promo/ActivatePromo';

const Activation = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState();
  const [openActive, setOpenActive] = useState(false);

  const createHandler = () => {
    setData();
    setOpenActive(true);
  };

  const actionsHandler = (_, data) => {
    setData(data);
    setOpenActive(true);
  };

  return (
    <>
      <ActivatePromo
        data={data}
        open={openActive}
        setIsLoading={setIsLoading}
        setOpen={setOpenActive}
      />

      <Table
        api='/promo/active'
        customQuery='&sort=-startDate'
        columns={activationC}
        loading={isLoading}
        createButtonText='Идэвхжүүлэх'
        actions={[{ key: 'EDIT', label: 'Идэвхжүүлэх' }]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default Activation;
