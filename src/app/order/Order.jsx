'use client';

import { OrderProvider } from '@/context/OrderContext';
import OrderContainer from '@/components/Order/Container';

const Order = ({ title }) => {
  return (
    <OrderProvider>
      <OrderContainer title={title} />
    </OrderProvider>
  );
};

export default Order;
