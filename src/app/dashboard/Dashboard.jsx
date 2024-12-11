'use client';

import { useEffect, useState } from 'react';
import { useMainContext } from '@/context/MainContext';
import { getRole, getUserStatus, setRole } from '@/lib/auth';
import { Select } from '@/ui';
import { apiList, callGet } from '@/axios/api';
import AdminLayout from '@/layouts/AdminLayout';
import Count from '@/components/Dashboard/Count';
import StatusAndIncome from '@/components/Dashboard/StatusAndIncome';
import Tops from '@/components/Dashboard/Tops';
import Order from '@/components/Dashboard/Order';
import TopEmployees from '@/components/Dashboard/TopEmployees';

const Dashboard = ({ title }) => {
  const { userInfo } = useMainContext();

  const [role, setUserRole] = useState('');
  const [userStatus, setUserStatus] = useState('');
  const [branchID, setBranchID] = useState('');
  const [branches, setBranches] = useState([]);
  const [orderMonth, setOrderMonth] = useState(1);

  useEffect(() => {
    setRole(getRole());
    setUserStatus(getUserStatus());

    callGet(`${apiList.branch}/list`).then((res) => {
      res?.items && setBranches(res.items);
    });
  }, []);

  const getOptions = () => {
    const options = [
      {
        label: 'Бүгд',
        value: '',
      },
    ];

    branches.map((branch) =>
      options.push({
        value: branch.id,
        label: branch.nickname,
      })
    );

    return options;
  };

  return (
    <AdminLayout title={title}>
      {(userStatus === 'STATUS_UNPAID' && role === 'COMPANY_ADMIN') || (
        <div className='flex flex-col gap-4.5'>
          <header className='w-full min-h-[40px] flex items-center rounded-2xl sm:rounded-3xl bg-white text-xl font-semibold px-3'>
            {title}, {userInfo?.firstName}
          </header>

          {branches?.length > 0 && (
            <span className='w-fit'>
              <Select
                options={getOptions()}
                value={branchID}
                widthFit
                onChange={(selected) => setBranchID(selected.value)}
              />
            </span>
          )}

          <Count branchID={branchID} />
          <StatusAndIncome branchID={branchID} />
          <Tops branchID={branchID} />
          <Order
            branchID={branchID}
            lastMonth={orderMonth}
            setLastMonth={setOrderMonth}
          />
          <TopEmployees
            branchID={branchID}
            lastMonth={orderMonth}
          />
        </div>
      )}
    </AdminLayout>
  );
};

export default Dashboard;
