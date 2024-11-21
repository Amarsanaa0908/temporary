'use client';

import { Table } from '@/ui';
import { roleSettingsC } from '@/lib/TableColumns/Admin/Admin/roleSettingsC';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';

const RoleSettings = () => {
  const { setReload } = useMainContext();
  const { showAlert } = useAlert();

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
            setReload(true);

            await callDelete(`${apiList.sadmin}/?id=${data.id}`);

            setReload(false);
          },
        });
        break;
    }
  };

  return (
    <Table
      api='admin/sadmin'
      columns={roleSettingsC}
      actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
      actionsHandler={actionsHandler}
    />
  );
};

export default RoleSettings;
