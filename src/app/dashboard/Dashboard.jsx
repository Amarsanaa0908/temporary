'use client';

import { useMainContext } from '@/context/MainContext';
import AdminLayout from '@/layouts/AdminLayout';
import BarChart from '@/components/Charts/MultiColumnChart';

const Dashboard = ({ title }) => {
  const { userInfo } = useMainContext();

  return (
    <AdminLayout title={title}>
      <header className='w-full flex items-center gap-3 mb-[10px]'>
        <div className='w-full h-[40px] flex items-center rounded-full bg-white text-xl font-semibold px-3'>
          {title}, {userInfo?.firstName}
        </div>
      </header>

      <BarChart />
    </AdminLayout>
  );
};

export default Dashboard;
