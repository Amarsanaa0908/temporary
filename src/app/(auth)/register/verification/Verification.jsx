'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { USER_STATUS } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { apiList, callGet } from '@/axios/api';
import BaseLayout from '@/layouts/BaseLayout';
import FileCheck from '@/components/Auth/Verification/FileCheck';
import Documents from '@/components/Auth/Verification/Documents';

const Verification = () => {
  const router = useRouter();

  const [role, setRole] = useState('');

  const [status, setStatus] = useState('');
  const [isOrga, setIsOrga] = useState([]);

  useEffect(() => {
    setRole(getUserRole());

    callGet(`${apiList.user}/status`).then((res) => {
      const userStatus = res.data.status;
      let newOrga = res.data.isOrg;

      if (newOrga === undefined) {
        newOrga = false;
      }

      setStatus(userStatus);
      setIsOrga(newOrga);
    });
  }, []);

  useEffect(() => {
    switch (status) {
      case USER_STATUS.firstLogin:
      case USER_STATUS.orgConfirm:
      case USER_STATUS.pending:
      case USER_STATUS.unpaid:
      case USER_STATUS.contract:
      case USER_STATUS.inactive:
        router.push((role === 'SUPER_ADMIN' ? '/admin' : '') + '/dashboard');
        break;

      case USER_STATUS.info:
      case USER_STATUS.service:
      case USER_STATUS.employee:
      case USER_STATUS.timetable:
      case USER_STATUS.order:
        router.push('/settings');
        break;
    }
  }, [status, router]);

  const renderContent = () => {
    switch (status) {
      case USER_STATUS.fileCheck:
        return <FileCheck />;

      case USER_STATUS.file:
      case USER_STATUS.normal:
        return (
          <Documents
            isOrga={isOrga}
            setStatus={setStatus}
          />
        );

      default:
        return;
    }
  };

  return (
    <BaseLayout shownBackground>
      <div className='h-full grid place-content-center'>{renderContent()}</div>
    </BaseLayout>
  );
};

export default Verification;
