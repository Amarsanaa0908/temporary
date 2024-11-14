import AdminLayout from '@/layouts/AdminLayout';
import { Tabs } from '@/ui';
import Box from '@/utils/Box';
import Report from '@/components/Admin/Promo/Report';

const Promo = ({ title }) => {
  const TAB_DATAS = [
    {
      title: 'Бүртгэл',
      content: 'Бүртгэл',
    },
    {
      title: 'Код идэвхжүүлэх',
      content: 'Код идэвхжүүлэх',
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
