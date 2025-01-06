import AdminLayout from '@/layouts/AdminLayout';
import { Tabs } from '@/ui';
import Box from '@/utils/Box';
import Registration from '@/components/Admin/Promo/Registration';
import Report from '@/components/Admin/Promo/Report';

const Promo = ({ title }) => {
  const TAB_DATAS = [
    {
      title: 'Бүртгэл',
      content: <Registration />,
    },
    {
      title: 'Тайлан',
      content: <Report />,
    },
  ];

  return (
    <AdminLayout>
      <Box
        title={title}
        subtitle='Промо код удирдах хэсэг'
      >
        <Tabs tabs={TAB_DATAS} />
      </Box>
    </AdminLayout>
  );
};
export default Promo;
