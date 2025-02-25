import Link from 'next/link';
import { Tabs } from '@/ui';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import MyPackage from '@/components/PackageInfo/MyPackage';
import PaymentConf from '@/components/PackageInfo/PaymentConf';
import Features from '@/components/Features';

const PagckageInfo = ({ title }) => {
  const TAB_DATAS = [
    {
      title: 'Миний багц',
      content: <MyPackage />,
    },
    {
      title: 'Төлбөрийн түүх',
      content: <PaymentConf />,
    },
  ];

  return (
    <AdminLayout>
      <div className='flex flex-col gap-4.5'>
        <Box
          title={title}
          subtitle='Таны багц амжилттай идэвхжсэн. Хэрэгцээндээ тохируулан үргэлжлүүлэн ашиглаарай!'
          right={
            <div className='w-full lg:w-auto flex justify-between lg:justify-normal flex-wrap gap-4.5 mt-2 lg:mt-0'>
              <Link
                className='normal_btn click_effect flex items-center whitespace-nowrap rounded-lg px-2 hover:border-primary'
                href='/payment?type=extend'
              >
                Багц сунгах
              </Link>

              <Link
                className='like_btn'
                href={{ pathname: '/payment', query: { type: 'upgrade' } }}
              >
                Багц ахиулах
              </Link>
            </div>
          }
        >
          <Tabs tabs={TAB_DATAS} />
        </Box>

        <Features />
      </div>
    </AdminLayout>
  );
};

export default PagckageInfo;
