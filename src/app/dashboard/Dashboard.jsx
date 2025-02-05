'use client';

import { useEffect, useState } from 'react';
import { USER_ROLES, USER_STATUS } from '@/lib/constants';
import { getUserRole, getUserStatus } from '@/lib/auth';
import { Select } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { apiList, callGet } from '@/axios/api';
import DashboardLayout from '@/layouts/DashboardLayout';
import Count from '@/components/Dashboard/Count';
import StatusAndIncome from '@/components/Dashboard/StatusAndIncome';
import Tops from '@/components/Dashboard/Tops';
import Order from '@/components/Dashboard/Order';
import TopEmployees from '@/components/Dashboard/TopEmployees';
import StartWelcomeFree from '@/components/Modals/StartWelcomeFree';

const Dashboard = ({ title }) => {
  const { userInfo } = useMainContext();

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
    callGet(`${apiList.payment}/list`).then((res) => {
      if (res?.items?.length > 0) {
        const { items } = res;

        const mine = items.map((item) => item.name);
        const hasWelcome = mine.includes('TimeX Welcome');

        if (!hasWelcome && userStatus === USER_STATUS.unpaid) {
          setOpenWelcome(true);
        }
      }

      if (!res?.items?.length > 0 && userStatus === USER_STATUS.unpaid) {
        setOpenWelcome(true);
      }
    });
  }, [userStatus]);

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
    <DashboardLayout
      title={title}
      firstName={userInfo?.firstName}
      subtitle='Хэрэглэгчийн статистик болон захиалгын шинэчлэгдсэн мэдээлэл бүгд энд'
    >
      <StartWelcomeFree
        open={openWelcome}
        setOpen={setOpenWelcome}
      />

      {(userStatus === USER_STATUS.unpaid && role !== USER_ROLES.company) || (
        <div className='flex flex-col gap-4.5'>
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
    </DashboardLayout>
  );
};

export default Dashboard;
