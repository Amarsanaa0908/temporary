'use client';

import { Table } from '@/ui';
import { paymentConfC } from '@/lib/TableColumns/paymentConfC';

const PaymentConf = () => {
  return (
    <Table
      api='/payment/list'
      columns={paymentConfC}
      noFilter
    />
  );
};

export default PaymentConf;
