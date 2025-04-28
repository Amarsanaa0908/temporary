'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { TbAlertTriangleFilled } from 'react-icons/tb';
import { Photo } from '@/ui';

const getDeviceType = () => {
  const ua = navigator.userAgent;

  if (/android/i.test(ua)) {
    return 'android';
  } else if (/iPad|iPhone|iPod/.test(ua)) {
    return 'ios';
  } else {
    return 'computer';
  }
};

const Profile = () => {
  const router = useRouter();

  const searchParams = useSearchParams();
  const userID = searchParams.get('id');

  const [hasID, setHasID] = useState(false);

  useEffect(() => {
    if (userID) {
      setHasID(true);

      const deviceType = getDeviceType();

      switch (deviceType) {
        case 'ios':
        case 'android':
          router.replace(`timex://profile/id=${userID}`);
          break;

        default:
          router.replace('/');
      }
    } else {
      setHasID(false);
    }
  }, [userID, router]);

  return (
    <main className='h-screen grid place-content-center bg-white'>
      {hasID ? (
        <Photo
          className='w-40'
          image='/images/logo_loader.gif'
          noIMG_URL
        />
      ) : (
        <div className='flex gap-3 border-orange-500 bg-white border rounded-xl px-4 py-3'>
          <TbAlertTriangleFilled
            color='orange'
            size={24}
          />

          <div className='flex flex-col gap-1'>
            <b>Ямар нэгэн алдаа гарлаа</b>
            <p>Та дахин оролдоно уу</p>
          </div>
        </div>
      )}
    </main>
  );
};

export default Profile;
