import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LuMenu } from 'react-icons/lu';
import { Photo } from '@/ui';
import { DollIcon, LogoutIcon, WalletPackageIcon } from '../icons';

const MobileSbar = ({
  role,
  profile,
  lastName,
  firstName,
  badgeNumber,
  menu,
  showPackage,
  logoutHandler,
  userLevel,
}) => {
  const pathname = usePathname();
  const drawerRef = useRef();

  const [shownDrawer, setShownDrawer] = useState(false);

  const closeOnClick = (e) => {
    if (drawerRef.current === e.target) {
      setShownDrawer(false);
    }
  };

  return (
    <div className='h-header block sm:hidden'>
      <div className='background_img_1 fixed z-modal w-screen h-header bg-white border-b border-white'>
        <div className='h-full flex justify-between items-center px-4.5'>
          <button
            className='normal_btn p-2'
            onClick={() => setShownDrawer((prev) => !prev)}
          >
            <LuMenu size={20} />
          </button>

          {role === 'SUPER_ADMIN' || (
            <Link
              className='normal_btn click_effect relative w-8 h-8 grid place-content-center rounded-xl'
              href='/notification'
            >
              <DollIcon />
              {badgeNumber}
            </Link>
          )}
        </div>

        {shownDrawer && (
          <div
            ref={drawerRef}
            className='fixed top-0 z-20 w-screen h-screen bg-gray-300/60'
            onClick={closeOnClick}
          >
            <aside className='w-3/4 h-full overflow-auto bg-white shadow-md border-r'>
              <div className='sticky top-0 flex justify-between items-center bg-white border-b px-4 py-3'>
                <Link
                  className='flex items-center gap-2'
                  href='/profile'
                >
                  <div className='relative'>
                    <Photo
                      className='w-8 h-8'
                      image={profile}
                      avatar
                    />

                    {role === 'SUPER_ADMIN' || (
                      <div className='absolute -bottom-1 -right-1 bg-gray-400 rounded-full'>
                        {userLevel(18)}
                      </div>
                    )}
                  </div>

                  {role === 'SUPER_ADMIN' ? (
                    'SUPER ADMIN'
                  ) : (
                    <span className='font-semibold leading-tight'>
                      {firstName ? firstName : lastName}
                    </span>
                  )}
                </Link>

                <button
                  className='normal_btn px-[6px]'
                  onClick={logoutHandler}
                >
                  <LogoutIcon />
                </button>
              </div>

              <div className='flex flex-col py-2 mx-2'>
                {showPackage && (
                  <Link
                    className={[
                      'flex items-center gap-3 text-sm rounded-lg px-3 py-2 mx-2 my-1 hover:bg-[#F6F0FF]',
                      pathname === '/package-info' ? 'text-primary' : '',
                    ].join(' ')}
                    href='/package-info'
                  >
                    <WalletPackageIcon
                      color={
                        pathname === '/package-info'
                          ? 'var(--primary-color)'
                          : '#354558'
                      }
                    />

                    <span className='font-light'>Багцын мэдээлэл</span>
                  </Link>
                )}

                <ul className='flex flex-col gap-2'>{menu}</ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};

export default MobileSbar;
