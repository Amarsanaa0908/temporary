'use client';

import { useState } from 'react';
import { AiOutlineStop } from 'react-icons/ai';
import { apiList, callDelete } from '@/axios/api';
import { Modal, Table } from '@/ui';
import { invitedC } from '@/lib/TableColumns/branch/invitedC';

const Invited = () => {
  const [isLoading, setIsLoading] = useState(false);

  const actionsHandler = (_, data) => {
    Modal.warning({
      content: (
        <p>
          Та "<b>{data.name}</b>" салбарын хүсэлтийг цуцлах гэж байна!
        </p>
      ),
      yesOnClick: async (id) => {
        setIsLoading(true);

        await callDelete(`${apiList.branch}?id=${data.id}`);
        Modal.hide(id);

        setIsLoading(false);
      },
    });
  };

  return (
    <Table
      api='/branch/invited'
      customQuery='&sort=-createdAt'
      columns={invitedC}
      loading={isLoading}
      actions={[{ key: 'CANCEL', icon: <AiOutlineStop />, label: 'Цуцлах' }]}
      actionsHandler={actionsHandler}
    />
  );
};

export default Invited;
