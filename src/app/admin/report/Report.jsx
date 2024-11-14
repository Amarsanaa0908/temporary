'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { reportC } from '@/lib/TableColumns/Admin/Report/reportC';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import ReportRoleSettings from '@/components/Modals/Admin/ReportRoleSettings';

const Report = ({ title }) => {
  const [data, setData] = useState();
  const [openSettings, setOpenSettings] = useState(false);

  const actionsHandler = (_, data) => {
    setData(data);

    setOpenSettings(true);
  };

  return (
    <AdminLayout>
      <Box
        title={title}
        noDivider
      >
        <ReportRoleSettings
          data={data}
          open={openSettings}
          setOpen={setOpenSettings}
        />

        <Table
          api='/report/permission'
          columns={reportC}
          actions={[{ key: 'EDIT', label: 'Тохиргоо' }]}
          actionsHandler={actionsHandler}
        />
      </Box>
    </AdminLayout>
  );
};

export default Report;
