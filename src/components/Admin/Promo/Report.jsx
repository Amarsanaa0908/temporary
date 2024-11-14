'use client';

import { Table } from '@/ui';
import { reportC } from '@/lib/TableColumns/Admin/Promo/reportC';

const Report = () => {
  return (
    <Table
      api='/promo/report'
      columns={reportC}
    />
  );
};

export default Report;
