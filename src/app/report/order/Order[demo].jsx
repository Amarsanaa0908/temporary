'use client';

import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import Demo from './Demo';

const Order = ({ title }) => {
  return (
    <AdminLayout>
      <Box
        title={title}
        noDivider
      >
        <Demo />
      </Box>
    </AdminLayout>
  );
};

export default Order;
