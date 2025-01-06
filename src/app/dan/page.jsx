'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAlert } from '@/context/AlertContext';
import { apiList, callPost } from '@/axios/api';

const DanComponent = () => {
  const searchParams = useSearchParams();
  const { showAlert } = useAlert();

  useEffect(() => {
    const code = searchParams.get('code');

    if (code) {
      callPost(`${apiList.user}/dan`, { code }, true).then((res) => {
        if (res?.status) {
          // window.location.replace('/');

          console.log('res--->', res);
        } else {
          showAlert({
            title: null,
            content: res.msg[0],
            borderColor: 'red',
            yesText: 'Нүүр хуудас луу шилжих',
            hiddenNoButton: true,
            onYes: () => window.location.replace('/'),
          });
        }
      });
    }
  }, [searchParams]);

  return (
    <div className='h-screen grid place-content-center bg-white'>
      <img
        src='/images/logo_loader.gif'
        style={{ width: 152 }}
      />
    </div>
  );
};

const Dan = () => {
  return (
    <Suspense>
      <DanComponent />
    </Suspense>
  );
};

export default Dan;
