'use client';

import { useState } from 'react';
import Image from 'next/image';
import { destroyTokens, sendUserRole } from '@/lib/auth';
import { Modal } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { apiList, callPatch } from '@/axios/api';
import AuthLoyout from '@/layouts/AuthLoyout';

const ChooseType = ({ role, setRole, changeStep }) => {
  const { setReload } = useMainContext();

  const [visibleAlert, setVisibleAlert] = useState(false);

  const logoutHandler = () => {
    Modal.warning({
      content: 'Та гарахдаа итгэлтэй байна уу?',
      widthFit: true,
      yesOnClick: () => {
        setReload(true);
        destroyTokens();
      },
    });
  };

  const continueOnClick = () => {
    if (role === 'user' || role === 'orga') {
      let _role;

      if (role === 'user') {
        _role = 'INDIVIDUAL_ADMIN';
      }

      if (role === 'orga') {
        _role = 'ORGANIZATION_ADMIN';
      }

      callPatch(`${apiList.user}/role`, { roleCode: _role }).then((res) => {
        if (res?.status) {
          sendUserRole(_role);

          changeStep(2);
          setVisibleAlert(false);
        }
      });
    } else {
      setVisibleAlert(true);
    }
  };

  return (
    <AuthLoyout title='Шинэ хэрэглэгч'>
      <p className='text-center text-sm -mt-6'>
        Та бүртгүүлэх төрлөө сонгоно уу.
      </p>

      <div className='flex flex-col gap-4 mt-6 mb-12'>
        <div className='flex justify-between gap-4'>
          <button
            className={[
              'normal_btn h-auto flex flex-col shadow px-3 pt-2 pb-3',
              role === 'orga' ? 'border-2 border-primary' : '',
            ].join(' ')}
            onClick={() => setRole('orga')}
          >
            <Image
              className='w-[108px] h-[108px] object-contain'
              src='/images/company.png'
              alt='company'
              width={500}
              height={500}
              priority
            />

            <p
              className={[
                'text-dark text-sm font-medium',
                role === 'orga' ? 'text-primary' : '',
              ].join(' ')}
            >
              Байгууллага
            </p>
          </button>

          <button
            className={[
              'normal_btn h-auto flex flex-col shadow px-3 pt-2 pb-3',
              role === 'user' ? 'border-2 border-primary' : '',
            ].join(' ')}
            onClick={() => setRole('user')}
          >
            <Image
              className='w-[108px] h-[108px] object-contain'
              src='/images/user.png'
              alt='user'
              width={500}
              height={500}
              priority
            />

            <p
              className={[
                'text-dark text-sm font-medium',
                role === 'user' ? 'text-primary' : '',
              ].join(' ')}
            >
              Хувь хүн
            </p>
          </button>
        </div>

        {visibleAlert && (
          <p className='text-red-500 text-center'>Төрлөө сонгоно уу</p>
        )}
      </div>

      <div className='flex flex-col items-center gap-4'>
        <button
          className='w-full rounded-full'
          onClick={continueOnClick}
        >
          Үргэлжлүүлэх
        </button>

        <button
          className='text_btn font-light'
          onClick={logoutHandler}
        >
          Бүртгэлээс гарах
        </button>
      </div>
    </AuthLoyout>
  );
};

export default ChooseType;
