import { Tabs } from '@/ui';
import AdminLayout from '@/layouts/AdminLayout';
import Box from '@/utils/Box';
import Web from '@/components/Admin/Banner/Web';
import Mobile from '@/components/Admin/Banner/Mobile';

const Banner = ({ title }) => {
  const TAB_DATAS = [
    {
      title: 'Вебийн баннер',
      content: <Web />,
    },
    {
      title: 'Утасны баннер',
      content: <Mobile />,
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

export default Banner;
