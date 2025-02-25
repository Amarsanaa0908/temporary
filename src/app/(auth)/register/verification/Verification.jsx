'use client';

import { useEffect, useState } from 'react';
import { USER_STATUS } from '@/lib/constants';
import { apiList, callGet } from '@/axios/api';
import BaseLayout from '@/layouts/BaseLayout';
import FileCheck from '@/components/Auth/Verification/FileCheck';
import Documents from '@/components/Auth/Verification/Documents';

const Verification = () => {
  const [status, setStatus] = useState('');
  const [isOrga, setIsOrga] = useState([]);

  useEffect(() => {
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
