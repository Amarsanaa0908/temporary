'use client';

import { useEffect, useState } from 'react';
import { USER_ROLES } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { transactionC } from '@/lib/TableColumns/Report/transactionC';
import Box from '@/utils/Box';
import ReportTable from '@/utils/ReportTable';
import AdminLayout from '@/layouts/AdminLayout';

const Transaction = ({ title }) => {
  const [role, setRole] = useState('');

  useEffect(() => {
    setRole(getUserRole());
  }, []);

  const getFilters = () => {
    const FILTERS = [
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
        key: 'createdAt',
        childKeys: ['createdAtStart', 'createdAtEnd'],
        label: 'Үүссэн огноо',
        type: 'rangeDate',
      },
      {
        key: 'amt',
        childKeys: ['amtMin', 'amtMax'],
        label: 'Орлого',
        type: 'amount',
      },
      {
        key: 'customerName',
        label: 'Захиалагчийн нэр',
      },
      {
        key: 'customerPhone',
        label: 'Захиалагчийн утас',
        type: 'phone',
      },
    ];

    if (role === USER_ROLES.company) {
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
          urlType='transaction'
          filters={getFilters()}
          columns={transactionC}
          excelName={title}
        />
      </Box>
    </AdminLayout>
  );
};

export default Transaction;
