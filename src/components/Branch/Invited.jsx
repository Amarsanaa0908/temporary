'use client';

import { useState } from 'react';
import { AiOutlineStop } from 'react-icons/ai';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import { Table } from '@/ui';
import { invitedC } from '@/lib/TableColumns/branch/invitedC';

const Invited = () => {
  const { showAlert, hideAlert } = useAlert();

  const [isLoading, setIsLoading] = useState(false);

  const actionsHandler = (_, data) => {
    showAlert({
      content: (
        <p>
          Та "<b>{data.name}</b>" салбарын хүсэлтийг цуцлах гэж байна!
        </p>
      ),
      yesText: 'Цуцлах',
      noText: 'Хаах',
      borderColor: 'red',
      onYes: async () => {
        setIsLoading(true);

        await callDelete(`${apiList.branch}?id=${data.id}`);
        hideAlert();

        setIsLoading(false);
      },
    });
  };

  return (
    <Table
      api='/branch/invited'
      customQuery='&sort=-createdAt'
      columns={invitedC}
      refresh={isLoading}
      actions={[{ key: 'CANCEL', icon: <AiOutlineStop />, label: 'Цуцлах' }]}
      actionsHandler={actionsHandler}
    />
  );
};

export default Invited;
