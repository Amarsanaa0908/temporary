'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/layouts/AdminLayout';
import { apiList, callGet } from '@/axios/api';
import Box from '@/utils/Box';

const Dashboard = ({ title }) => {
  const [data, setData] = useState();

  useEffect(() => {
    callGet(`${apiList.admin}/dashboard`).then((res) => {
      if (res) {
        setData(res);
      }
    });
  }, []);

  return (
    <AdminLayout title={title}>
      <header className='w-full flex items-center gap-3 mb-[10px]'>
        <span className='w-full h-[40px] flex items-center rounded-full bg-white text-xl font-semibold px-3'>
          {title}, Super Admin
        </span>
      </header>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4.5 mt-4.5'>
        <Box noDivider>
          <div className='h-32 flex flex-col justify-between'>
            <span className='text-sm'>
              <b>Салбартай байгууллага</b>
              <b>(Үйлчилгээний эрхтэй)</b>
            </span>

            <b className='text-[32px]'>{data?.orgBranchNormal}</b>
          </div>
        </Box>

        <Box noDivider>
          <div className='h-32 flex flex-col justify-between'>
            <span className='text-sm'>
              <b>Салбартай байгууллага</b>
              <b>(Үйлчилгээний эрхгүй)</b>
            </span>

            <b className='text-[32px]'>{data?.orgBranch}</b>
          </div>
        </Box>

        <Box noDivider>
          <div className='h-32 flex flex-col justify-between'>
            <span className='text-sm'>
              <b>Байгууллага</b>
              <b>(Үйлчилгээний эрхтэй)</b>
            </span>

            <b className='text-[32px]'>{data?.orgNormal}</b>
          </div>
        </Box>

        <Box noDivider>
          <div className='h-32 flex flex-col justify-between'>
            <span className='text-sm'>
              <b>Байгууллага</b>
              <b>(Үйлчилгээний эрхгүй)</b>
            </span>

            <b className='text-[32px]'>{data?.org}</b>
          </div>
        </Box>

        <Box noDivider>
          <div className='h-32 flex flex-col justify-between'>
            <span className='text-sm'>
              <b>Салбар</b>
              <b>(Үйлчилгээний эрхтэй)</b>
            </span>

            <b className='text-[32px]'>{data?.branchNormal}</b>
          </div>
        </Box>

        <Box noDivider>
          <div className='h-32 flex flex-col justify-between'>
            <span className='text-sm'>
              <b>Салбар</b>
              <b>(Үйлчилгээний эрхгүй)</b>
            </span>

            <b className='text-[32px]'>{data?.branch}</b>
          </div>
        </Box>

        <Box noDivider>
          <div className='h-32 flex flex-col justify-between'>
            <span className='text-sm'>
              <b>Хувь хүн</b>
              <b>(Үйлчилгээний эрхтэй)</b>
            </span>

            <b className='text-[32px]'>{data?.personNormal}</b>
          </div>
        </Box>

        <Box noDivider>
          <div className='h-32 flex flex-col justify-between'>
            <span className='text-sm'>
              <b>Хувь хүн</b>
              <b>(Үйлчилгээний эрхгүй)</b>
            </span>

            <b className='text-[32px]'>{data?.person}</b>
          </div>
        </Box>

        <Box noDivider>
          <div className='h-32 flex flex-col justify-between'>
            <span className='text-sm'>
              <b>Ажилтан</b>
              <b>(Нийт хэрэглэгч)</b>
            </span>

            <b className='text-[32px]'>{data?.employee}</b>
          </div>
        </Box>

        <Box noDivider>
          <div className='h-32 flex flex-col justify-between'>
            <span className='text-sm'>
              <b>Хэрэглэгч</b>
              <b>(Нийт хэрэглэгч)</b>
            </span>

            <b className='text-[32px]'>{data?.user}</b>
          </div>
        </Box>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
