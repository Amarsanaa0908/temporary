'use client';

import { useEffect, useState } from 'react';
import { USER_ROLES } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { orderC } from '@/lib/TableColumns/Report/orderC';
import Box from '@/utils/Box';
import ReportTable from '@/utils/ReportTable';
import AdminLayout from '@/layouts/AdminLayout';

const Order = ({ title }) => {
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
        key: 'duration',
        label: 'Үргэжлэх хугацаа',
        type: 'select',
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
        childKeys: ['orderDateStart', 'orderDateEnd'],
        label: 'Захиалга өгсөн огноо',
        type: 'rangeDate',
      },
      {
        key: 'prePayment',
        childKeys: ['prePaymentMin', 'prePaymentMax'],
        label: 'Урьдчилгаа төлбөр',
        type: 'amount',
      },
      {
        label: 'Төлөв',
        key: 'statusCode',
        type: 'multiSelect',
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
          urlType='order'
          filters={getFilters()}
          columns={orderC}
          excelName={title}
        />
      </Box>
    </AdminLayout>
  );
};

export default Order;
