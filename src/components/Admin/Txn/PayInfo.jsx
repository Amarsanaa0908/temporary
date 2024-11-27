'use client';

import { LuClipboardCopy } from 'react-icons/lu';
import { Notification, Table } from '@/ui';
import { payInfoC } from '@/lib/TableColumns/Admin/Transactions/payInfoC';

const PayInfo = () => {
  const handleCopyID = async (_, data) => {
    try {
      await navigator.clipboard.writeText(data.id);

      Notification.success({
        desc: 'ID хуулагдлаа',
      });
    } catch (err) {
      Notification.error({
        title: 'Амжилтгүй',
        desc: 'ID хуулагдсангүй',
      });
    }
  };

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
