'use client';

import { orderC } from '@/lib/TableColumns/Admin/Report/orderC';
import Box from '@/utils/Box';
import ReportTable from '@/utils/ReportTable';
import AdminLayout from '@/layouts/AdminLayout';

const Order = ({ title }) => {
  const getFilters = () => {
    const FILTERS = [
      {
        label: 'Эхлэх огноо',
        key: 'startDate',
        type: 'date',
        required: true,
      },
      {
        label: 'Дуусах огноо',
        key: 'endDate',
        type: 'date',
        required: true,
      },
      {
        label: 'Эхлэх цаг',
        key: 'startTime',
        type: 'time',
      },
      {
        label: 'Дуусах цаг',
        key: 'endTime',
        type: 'time',
      },
      {
        label: 'Үргэжлэх хугацаа',
        key: 'duration',
        type: 'select',
      },
      {
        label: 'Захиалагчийн нэр',
        key: 'customerName',
      },
      {
        label: 'Захиалагчийн утас',
        key: 'customerPhone',
        type: 'intInput',
      },
      {
        label: 'Үйлчилгээ',
        key: 'serviceId',
        type: 'select',
      },
      {
        label: 'Ажилтны нэр',
        key: 'employeeId',
        type: 'select',
      },

      {
        merged: true,
        label: 'Захиалга өгсөн огноо',
        key: 'orderDate',
        children: [
          {
            label: 'Эхлэх',
            key: 'orderDateStart',
            type: 'date',
          },
          {
            label: 'Дуусах',
            key: 'orderDateEnd',
            type: 'date',
          },
        ],
      },

      {
        merged: true,
        label: 'Урьдчилгаа төлбөр',
        key: 'prePayment',
        children: [
          {
            label: 'Бага дүн',
            key: 'prePaymentMin',
            type: 'amount',
          },
          {
            label: 'Их дүн',
            key: 'prePaymentMax',
            type: 'amount',
          },
        ],
      },

      {
        label: 'Төлөв',
        key: 'statusCode',
        type: 'multiSelect',
      },
    ];

    // if (ROLE === ADMIN_TYPES.company) {
    //   FILTERS.unshift({
    //     label: 'Салбар',
    //     key: 'branch',
    //     type: 'select',
    //     required: true,
    //   });
    // }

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
