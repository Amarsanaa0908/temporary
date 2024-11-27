'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { roleSettingsC } from '@/lib/TableColumns/Admin/Admin/roleSettingsC';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';

const RoleSettings = () => {
  const { showAlert } = useAlert();

  const [isLoading, setIsLoading] = useState(false);

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'EIDT':
        break;
      case 'DELETE':
        showAlert({
          content: (
            <p>
              Та "<b>{data.username}</b>" утасны дугаартай админийг устгах гэж
              байна!
            </p>
          ),
          borderColor: 'red',
          onYes: async () => {
            setIsLoading(true);

            await callDelete(`${apiList.sadmin}/?id=${data.id}`);

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <Table
      api='admin/sadmin'
      columns={roleSettingsC}
      loading={isLoading}
      actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
      actionsHandler={actionsHandler}
    />
  );
};

export default RoleSettings;
