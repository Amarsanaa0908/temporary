import { Tabs } from '@/ui';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import List from '@/components/Admin/Admin/List';
import RoleSettings from '@/components/Admin/Admin/RoleSettings';

const Admin = ({ title }) => {
  const TAB_DATAS = [
    {
      title: 'Админы жагсаалт',
      content: <List />,
    },
    {
      title: 'Эрхийн тохиргоо',
      content: <RoleSettings />,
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
export default Admin;
