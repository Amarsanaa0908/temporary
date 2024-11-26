'use client';

import { useEffect, useState } from 'react';
import { getRole } from '@/lib/auth';
import { ADMIN_TYPES } from '@/lib/constants';
import { topC } from '@/lib/TableColumns/Admin/Report/topC';
import Box from '@/utils/Box';
import ReportTable from '@/utils/ReportTable';
import AdminLayout from '@/layouts/AdminLayout';

const Top = ({ title }) => {
  const [role, setRole] = useState('');

  useEffect(() => {
    setRole(getRole());
  }, []);

  const getFilters = () => {
    const FILTERS = [
      {
        required: true,
        key: 'topType',
        label: 'Төрөл',
        type: 'select',
      },
      {
        required: true,
        key: 'dates',
        childKeys: ['startDate', 'endDate'],
        label: 'Огноо',
        type: 'rangeDate',
      },
      {
        key: 'times',
        childKeys: ['startTime', 'endTime'],
        label: 'Цаг',
        type: 'rangeTime',
      },
      {
        required: true,
        key: 'sort',
        label: 'Эрэмбэ',
        type: 'select',
      },
      {
        required: true,
        key: 'limit',
        childKeys: ['amtMin', 'amtMax'],
        label: 'Байр',
        type: 'select',
      },
    ];

    if (role === ADMIN_TYPES.company) {
      FILTERS.unshift({
        required: true,
        key: 'branch',
        label: 'Салбар',
        type: 'select',
      });
    }

    return FILTERS;
  };

  return (
    <AdminLayout>
      <Box
        title={title}
        noDivider
      >
        <ReportTable
          urlType='top'
          filters={getFilters()}
          columns={topC}
          excelName={title}
        />
      </Box>
    </AdminLayout>
  );
};

export default Top;
