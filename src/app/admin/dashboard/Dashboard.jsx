'use client';

import { useEffect, useState } from 'react';
import { apiList, callGet } from '@/axios/api';
import DashboardLayout from '@/layouts/DashboardLayout';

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
    <DashboardLayout
      title={title}
      firstName='Super Admin'
    >
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4.5'>
        <div className='min-h-32 flex flex-col justify-between border rounded-2xl p-4.5'>
          <span className='text-sm'>
            <b>Салбартай байгууллага </b>
            <b>(Үйлчилгээний эрхтэй)</b>
          </span>

          <b className='text-[32px]'>{data?.orgBranchNormal}</b>
        </div>

        <div className='min-h-32 flex flex-col justify-between border rounded-2xl p-4.5'>
          <span className='text-sm'>
            <b>Салбартай байгууллага </b>
            <b>(Үйлчилгээний эрхгүй)</b>
          </span>

          <b className='text-[32px]'>{data?.orgBranch}</b>
        </div>

        <div className='min-h-32 flex flex-col justify-between border rounded-2xl p-4.5'>
          <span className='text-sm'>
            <b>Байгууллага </b>
            <b>(Үйлчилгээний эрхтэй)</b>
          </span>

          <b className='text-[32px]'>{data?.orgNormal}</b>
        </div>

        <div className='min-h-32 flex flex-col justify-between border rounded-2xl p-4.5'>
          <span className='text-sm'>
            <b>Байгууллага </b>
            <b>(Үйлчилгээний эрхгүй)</b>
          </span>

          <b className='text-[32px]'>{data?.org}</b>
        </div>

        <div className='min-h-32 flex flex-col justify-between border rounded-2xl p-4.5'>
          <span className='text-sm'>
            <b>Салбар </b>
            <b>(Үйлчилгээний эрхтэй)</b>
          </span>

          <b className='text-[32px]'>{data?.branchNormal}</b>
        </div>

        <div className='min-h-32 flex flex-col justify-between border rounded-2xl p-4.5'>
          <span className='text-sm'>
            <b>Салбар </b>
            <b>(Үйлчилгээний эрхгүй)</b>
          </span>

          <b className='text-[32px]'>{data?.branch}</b>
        </div>

        <div className='min-h-32 flex flex-col justify-between border rounded-2xl p-4.5'>
          <span className='text-sm'>
            <b>Хувь хүн </b>
            <b>(Үйлчилгээний эрхтэй)</b>
          </span>

          <b className='text-[32px]'>{data?.personNormal}</b>
        </div>

        <div className='min-h-32 flex flex-col justify-between border rounded-2xl p-4.5'>
          <span className='text-sm'>
            <b>Хувь хүн </b>
            <b>(Үйлчилгээний эрхгүй)</b>
          </span>

          <b className='text-[32px]'>{data?.person}</b>
        </div>

        <div className='min-h-32 flex flex-col justify-between border rounded-2xl p-4.5'>
          <span className='text-sm'>
            <b>Ажилтан </b>
            <b>(Нийт хэрэглэгч)</b>
          </span>

          <b className='text-[32px]'>{data?.employee}</b>
        </div>

        <div className='min-h-32 flex flex-col justify-between border rounded-2xl p-4.5'>
          <span className='text-sm'>
            <b>Хэрэглэгч </b>
            <b>(Нийт хэрэглэгч)</b>
          </span>

          <b className='text-[32px]'>{data?.user}</b>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
