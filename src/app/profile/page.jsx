'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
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

// const Profile = () => {
//   const router = useRouter();

//   const searchParams = useSearchParams();
//   const userID = searchParams.get('id');

//   const [hasID, setHasID] = useState(false);

//   useEffect(() => {
//     if (userID) {
//       setHasID(true);

//       const deviceType = getDeviceType();

//       switch (deviceType) {
//         case 'ios':
//         case 'android':
//           router.replace(`timex://profile/id=${userID}`);
//           break;

//         default:
//           router.replace('/');
//       }
//     } else {
//       setHasID(false);
//     }
//   }, [userID, router]);

//   return (
//     <main className='h-screen grid place-content-center bg-white'>
//       {hasID ? (
//         <Photo
//           className='w-40'
//           image='/images/logo_loader.gif'
//           noIMG_URL
//         />
//       ) : (
//         <div className='flex gap-3 border-orange-500 bg-white border rounded-xl px-4 py-3'>
//           <TbAlertTriangleFilled
//             color='orange'
//             size={24}
//           />

//           <div className='flex flex-col gap-1'>
//             <b>Ямар нэгэн алдаа гарлаа</b>
//             <p>Та дахин оролдоно уу</p>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// };

// export default Profile;

const Profile = () => {
  const searchParams = useSearchParams();
  const userID = searchParams.get('id');

  const [onPC, setOnPC] = useState(true);

  useEffect(() => {
    setOnPC(true);

    if (window.innerWidth < 800) {
      setOnPC(false);

      if (userID) {
        switch (getDeviceType()) {
          case 'android':
            setTimeout(() => {
              window.location.href =
                'https://play.google.com/store/apps/details?id=mn.timex.timex&pcampaignid=web_share';
            }, 2000);
            break;

          case 'ios':
            setTimeout(() => {
              window.location.href =
                'https://apps.apple.com/us/app/timex-mn/id6470434425';
            }, 2000);
            break;
        }

        window.location.href = `timex://profile/id=${userID}`;
      }
    }
  }, [userID]);

  const renderContent = () => {
    const alertWrapper = (content) => (
      <div className='flex gap-3 border-orange-500 bg-white border rounded-xl px-4 py-3'>
        <TbAlertTriangleFilled
          color='orange'
          size={24}
        />

        {content}
      </div>
    );

    if (userID) {
      return onPC ? (
        alertWrapper(
          <div className='flex flex-col gap-1'>
            <b>Анхааруулга</b>
            <p>Та утас эсвэл таблетаар орно уу</p>
          </div>
        )
      ) : (
        <Photo
          className='w-40'
          image='/images/logo_loader.gif'
          noIMG_URL
        />
      );
    } else {
      return alertWrapper(
        <div className='flex flex-col gap-1'>
          <b>Ямар нэгэн алдаа гарлаа</b>
          <p>Та дахин оролдоно уу</p>
        </div>
      );
    }
  };

  return (
    <main className='h-screen grid place-content-center bg-white'>
      {renderContent()}
    </main>
  );
};

export default Profile;
