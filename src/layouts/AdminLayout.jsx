'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { disableSmallMenu, enableSmallMenu, getSmallMenu } from '@/lib/helper';
import Sidebar from '@/utils/Sidebar';
import { useMainContext } from '@/context/MainContext';
import { Photo } from '@/ui';

const Component = ({ children }) => {
  const searchParams = useSearchParams();
  const fromAnotherPage = searchParams.get('from');

  const { fetchUserStatus, activeWelcomeFree } = useMainContext();

  const [isMounted, setIsMounted] = useState(false);
  const [smallMenu, setSmallMenu] = useState();
  const [activingWelcome, setActivingWelcome] = useState(false);

  useEffect(() => {
    if (fromAnotherPage === 'activate_welcome') {
      setActivingWelcome(true);

      activeWelcomeFree(setActivingWelcome, true);
    }
  }, [fromAnotherPage, fetchUserStatus]);

  useEffect(() => {
    setSmallMenu(getSmallMenu() === 'YES');

    setIsMounted(true);
  }, []);

  const smallMenuHandler = () => {
    setSmallMenu((prev) => !prev);

    if (smallMenu) {
      disableSmallMenu();
    } else {
      enableSmallMenu();
    }
  };

  if (isMounted) {
    return activingWelcome ? (
      <main className='h-screen flex flex-col justify-center items-center gap-2'>
        <Photo
          className='w-40'
          image='/images/logo_loader.gif'
          noIMG_URL
        />

        <b className='w-96 text-xl text-center'>
          Таны багцыг идэвхжүүлж байна түр хүлээнэ үү
        </b>
      </main>
    ) : (
      <main className='w-full h-full min-h-screen sm:h-screen background_img_2 bg-[#f0f2f5]'>
        <Sidebar
          smallMenu={smallMenu}
          smallMenuHandler={smallMenuHandler}
        />

        <div
          className={[
            'my_effect sm:absolute sm:h-screen overflow-auto p-5',
            smallMenu
              ? 'left-small_menu sm:w-adn_small_content'
              : 'left-menu sm:pl-0 sm:pr-5 sm:w-adn_content',
          ].join(' ')}
          style={{ minHeight: 'calc(100vh - 60px)' }}
        >
          {children}
        </div>
      </main>
    );
  }

  return <main className='w-full h-screen background_img_2 bg-[#f0f2f5]' />;
};

const AdminLayout = ({ children }) => {
  return (
    <Suspense>
      <Component>{children}</Component>
    </Suspense>
  );
};

export default AdminLayout;
