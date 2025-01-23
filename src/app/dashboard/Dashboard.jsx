'use client';

import { useEffect, useState } from 'react';
import { useMainContext } from '@/context/MainContext';
import { getUserRole, getUserStatus } from '@/lib/auth';
import { Select } from '@/ui';
import { apiList, callGet } from '@/axios/api';
import AdminLayout from '@/layouts/AdminLayout';
import Count from '@/components/Dashboard/Count';
import StatusAndIncome from '@/components/Dashboard/StatusAndIncome';
import Tops from '@/components/Dashboard/Tops';
import Order from '@/components/Dashboard/Order';
import TopEmployees from '@/components/Dashboard/TopEmployees';
import StartWelcomeFree from '@/components/Modals/StartWelcomeFree';
import { useAlert } from '@/context/AlertContext';

const Dashboard = ({ title }) => {
  const { userInfo } = useMainContext();
  const { hideAlert } = useAlert();

  const [role, setRole] = useState('');
  const [userStatus, setUserStatus] = useState('');
  const [branchID, setBranchID] = useState('');
  const [branches, setBranches] = useState([]);
  const [orderMonth, setOrderMonth] = useState(1);
  const [openWelcome, setOpenWelcome] = useState(false);

  useEffect(() => {
    setRole(getUserRole());
    setUserStatus(getUserStatus());

    callGet(`${apiList.branch}/list`).then((res) => {
      res?.items && setBranches(res.items);
    });
  }, []);

  useEffect(() => {
    hideAlert();

    callGet(`${apiList.payment}/list`).then((res) => {
      let showWelcome = false;

      if (res?.items?.length > 0) {
        const { items } = res;

        const activeArr = items.map((item) => item.active);
        const hasActive = activeArr.includes(true);

        showWelcome = !hasActive;
      } else {
        showWelcome = true;
      }

      setOpenWelcome(showWelcome);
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
      <StartWelcomeFree
        open={openWelcome}
        setOpen={setOpenWelcome}
      />

      {(userStatus === 'STATUS_UNPAID' && role !== 'COMPANY_ADMIN') || (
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
