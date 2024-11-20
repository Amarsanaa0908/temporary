import AdminLayout from '@/layouts/AdminLayout';
import { Tabs } from '@/ui';
import Box from '@/utils/Box';
import EditPromo from '@/components/Modals/Admin/Promo/EditRegistration';
import Registration from '@/components/Admin/Promo/Registration';
import Activation from '@/components/Admin/Promo/Activation';
import Report from '@/components/Admin/Promo/Report';

const Promo = ({ title }) => {
  const TAB_DATAS = [
    {
      title: 'Бүртгэл',
      content: <Registration />,
    },
    {
      title: 'Код идэвхжүүлэх',
      content: <Activation />,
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
