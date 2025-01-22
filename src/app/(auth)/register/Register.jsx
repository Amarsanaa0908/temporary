'use client';

import { useEffect, useState } from 'react';
import AuthLoyout from '@/layouts/AuthLoyout';
import RegisterStep from '@/components/Auth/Register/RegisterStep';
import ConfirmPhone from '@/components/Auth/Register/ConfirmPhone';
import { callGet } from '@/axios/api';

const Register = () => {
  const [banners, setBanners] = useState();
  const [step, setStep] = useState(1);
  const [userID, setUserID] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    callGet('/ref/register').then((res) => {
      if (res?.items?.length > 0) {
        const { items } = res;

        const _banners = items
          .sort((a, b) => a.category.localeCompare(b.category))
          .map((item) => item.imagePath);

        setBanners(_banners);
      }
    });
  }, []);

  const getTitle = () => {
    switch (step) {
      case 1:
        return 'Бүртгүүлэх';
      case 2:
        return 'Утасны дугаар баталгаажуулах';
    }
  };

  const renderContent = () => {
    switch (step) {
      case 1:
        return (
          <RegisterStep
            setUserID={setUserID}
            setPhone={setPhone}
            changeStep={setStep}
          />
        );

      case 2:
        return (
          <ConfirmPhone
            userID={userID}
            phone={phone}
          />
        );

      default:
        return;
    }
  };

  return (
    <AuthLoyout
      title={getTitle()}
      banners={banners}
      step={step}
      changeStep={setStep}
    >
      {renderContent()}
    </AuthLoyout>
  );
};

export default Register;
