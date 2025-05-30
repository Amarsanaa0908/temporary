'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { USER_ROLES, USER_STATUS } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { apiList, callGet } from '@/axios/api';
import BaseLayout from '@/layouts/BaseLayout';
import FileCheck from '@/components/Auth/Verification/FileCheck';
import Documents from '@/components/Auth/Verification/Documents';

const Verification = () => {
  const searchParams = useSearchParams();
  const fromAnotherPage = searchParams.get('from');

  const [status, setStatus] = useState('');
  const [isOrga, setIsOrga] = useState([]);

  useEffect(() => {
    if (fromAnotherPage === 'my_info') {
      setStatus(USER_STATUS.file);
      setIsOrga(false);
    } else {
      callGet(`${apiList.user}/status`).then((res) => {
        const userStatus = res.data.status;
        let newOrga = res.data.isOrg;

        if (newOrga === undefined) {
          newOrga = false;
        }

        if (getUserRole() === USER_ROLES.organization) {
          newOrga = true;
        }

        setStatus(userStatus);
        setIsOrga(newOrga);
      });
    }
  }, [fromAnotherPage]);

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
