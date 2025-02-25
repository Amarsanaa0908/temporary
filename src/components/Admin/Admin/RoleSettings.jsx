'use client';

import { useState } from 'react';
import { Modal, Table } from '@/ui';
import { roleSettingsC } from '@/lib/TableColumns/Admin/Admin/roleSettingsC';
import { apiList, callDelete } from '@/axios/api';

const RoleSettings = () => {
  const [isLoading, setIsLoading] = useState(false);

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'EDIT':
        break;
      case 'DELETE':
        Modal.warning({
          content: (
            <p>
              Та "<b>{data.username}</b>" утасны дугаартай админийг устгах гэж
              байна!
            </p>
          ),
          yesOnClick: async (id) => {
            setIsLoading(true);

            await callDelete(`${apiList.sadmin}/?id=${data.id}`);
            Modal.hide(id);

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
