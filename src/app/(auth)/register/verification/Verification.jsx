'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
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
      case 'STATUS_FIRST_LOGIN':
      case 'STATUS_ORG_CONFIRM':
      case 'STATUS_PENDING':
      case 'STATUS_UNPAID':
      case 'STATUS_CONTRACT':
      case 'STATUS_INACTVE':
        if (role === 'SUPER_ADMIN') {
          router.push('/admin/dashboard');
          break;
        } else {
          router.push('/dashboard');
          break;
        }

      case 'STATUS_INFO':
      case 'STATUS_SERVICE':
      case 'STATUS_EMPLOYEE':
      case 'STATUS_TIMETABLE':
      case 'STATUS_ORDER':
        router.push('/settings');
        break;
    }
  }, [status, router]);

  const renderContent = () => {
    switch (status) {
      case 'STATUS_FILE_CHECK':
        return <FileCheck />;

      case 'STATUS_NORMAL':
      case 'STATUS_FILE':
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
