import { Tabs } from '@/ui';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import PayLog from '@/components/Admin/Tnx/PayLog';
import PayInfo from '@/components/Admin/Tnx/PayInfo';

const Txn = ({ title }) => {
  const TAB_DATAS = [
    {
      title: 'Танигдаагүй төлбөр',
      content: <PayLog />,
    },
    {
      title: 'Хүлээгдэж буй төлөлт',
      content: <PayInfo />,
    },
  ];

  return (
    <AdminLayout>
      <Box title={title}>
        <Tabs tabs={TAB_DATAS} />
      </Box>
    </AdminLayout>
  );
};
export default Txn;
