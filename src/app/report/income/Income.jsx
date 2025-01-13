'use client';

import { useEffect, useState } from 'react';
import { getUserRole } from '@/lib/auth';
import { ADMIN_TYPES } from '@/lib/constants';
import { incomeC } from '@/lib/TableColumns/Report/incomeC';
import Box from '@/utils/Box';
import ReportTable from '@/utils/ReportTable';
import AdminLayout from '@/layouts/AdminLayout';

const Income = ({ title }) => {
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
        label: 'Захиалгын огноо',
        type: 'rangeDate',
      },
      {
        key: 'times',
        childKeys: ['startTime', 'endTime'],
        label: 'Захиалгын цаг',
        type: 'rangeTime',
      },
      {
        key: 'serviceId',
        label: 'Үйлчилгээ',
        type: 'select',
      },
      {
        key: 'employeeId',
        label: 'Ажилтны нэр',
        type: 'select',
      },
      {
        key: 'orderDates',
        childKeys: ['qpayDateStart', 'qpayDateEnd'],
        label: 'Урьдчилгаа төлсөн огноо',
        type: 'rangeDate',
      },
      {
        key: 'prePayment',
        childKeys: ['prePaymentMin', 'prePaymentMax'],
        label: 'Урьдчилгаа төлбөр',
        type: 'amount',
      },
      {
        key: 'price',
        childKeys: ['priceMin', 'priceMax'],
        label: 'Бүртгэсэн үнийн дүн',
        type: 'amount',
      },
      {
        key: 'priceUpdated',
        childKeys: ['priceUpdatedMin', 'priceUpdatedMax'],
        label: 'Зассан үнийн дүн',
        type: 'amount',
      },
      {
        key: 'sales',
        childKeys: ['salesMin', 'salesMax'],
        label: 'Орлогын дүн',
        type: 'amount',
      },
      {
        label: 'Төлөв',
        key: 'statusCode',
        type: 'multiSelect',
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
          urlType='income'
          filters={getFilters()}
          columns={incomeC}
          excelName={title}
        />
      </Box>
    </AdminLayout>
  );
};

export default Income;
