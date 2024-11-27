import AdminLayout from '@/layouts/AdminLayout';
import { Tabs } from '@/ui';
import Box from '@/utils/Box';
import List from '@/components/Branch/List';
import Invited from '@/components/Branch/Invited';

const Branch = ({ title }) => {
  const TAB_DATAS = [
    {
      title: 'Салбарын жагсаалт',
      content: <List />,
    },
    {
      title: 'Салбар нэмэх хүсэлтүүд',
      content: <Invited />,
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

export default Branch;
