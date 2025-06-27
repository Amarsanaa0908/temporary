'use client';

import { LuClipboardCopy } from 'react-icons/lu';
import { copyClipboard } from '@/lib/helper';
import { Table } from '@/ui';
import { payInfoC } from '@/lib/TableColumns/Admin/Transactions/payInfoC';

const PayInfo = () => {
  const handleCopyID = async (_, data) => copyClipboard(data.id);

  return (
    <Table
      api='/admin/payment/info'
      columns={payInfoC}
      actionHeader='ID хуулах'
      actions={[
        {
          key: 'COPY',
          icon: <LuClipboardCopy />,
          label: 'Хуулах',
        },
      ]}
      actionsHandler={handleCopyID}
    />
  );
};

export default PayInfo;
