'use client';

import { useEffect, useState } from 'react';
import { USER_ROLES } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { apiList, callGet } from '@/axios/api';
import ChooseType from '@/components/Auth/Info/ChooseType';
import UserInfo from '@/components/Auth/Info/UserInfo';
import OrgaInfo from '@/components/Auth/Info/OrgaInfo';

const Info = () => {
  const [data, setData] = useState();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('');

  useEffect(() => {
    let role = getUserRole();

    if (!role || role === 'undefined' || role === 'null') {
      role = null;
    }

    if (role) {
      setStep(2);
    }

    if (role) {
      if (role === USER_ROLES.individual) {
        setRole('user');
      } else {
        setRole('orga');
      }
    }

    callGet(`${apiList.user}/register`).then((res) => {
      if (res?.status) {
        setData(res.data);
      }
    });
  }, []);

  const renderContent = () => {
    switch (step) {
      case 1:
        return (
          <ChooseType
            role={role}
            setRole={setRole}
            changeStep={setStep}
          />
        );

      case 2:
        if (role === 'user') {
          return (
            <UserInfo
              data={data}
              changeStep={setStep}
            />
          );
        }
        if (role === 'orga') {
          return (
            <OrgaInfo
              data={data}
              changeStep={setStep}
            />
          );
        }

      default:
        return;
    }
  };

  return renderContent();
};

export default Info;
