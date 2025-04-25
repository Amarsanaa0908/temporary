import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LuMenu } from 'react-icons/lu';
import { USER_ROLES, USER_STATUS } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { Photo } from '@/ui';
import { DollIcon, LogoutIcon, WalletPackageIcon } from '../icons';
import { useMainContext } from '@/context/MainContext';

const MobileSbar = ({
  profile,
  lastName,
  firstName,
  renderBadgeNumber,
  menu,
  showPackage,
  logoutHandler,
  userLevel,
}) => {
  const { userStatus } = useMainContext();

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
      <div className='fixed z-50 w-full h-header bg-white shadow-[0_0_24px_0_#0E0E0E1F]'>
        <div className='h-full flex justify-between items-center px-4.5'>
          <button
            className='normal_btn p-2'
            onClick={() => setShownDrawer((prev) => !prev)}
          >
            <LuMenu size={20} />
          </button>

          {getUserRole() === USER_ROLES.super || (
            <Link
              className='normal_btn click_effect relative w-8 h-8 grid place-content-center rounded-xl'
              href='/notification'
            >
              <span
                className={renderBadgeNumber()?.count ? 'animate-bell' : ''}
              >
                <DollIcon
                  color={
                    pathname === '/notification'
                      ? 'var(--primary-color)'
                      : `var(${
                          userStatus === USER_STATUS.unpaid
                            ? '--dark-grey-color'
                            : '--dark-color'
                        })`
                  }
                  fillColor={
                    pathname === '/notification'
                      ? 'var(--primary-color)'
                      : 'none'
                  }
                />
              </span>
              {renderBadgeNumber()?.view}
            </Link>
          )}
        </div>

        {shownDrawer && (
          <div
            ref={drawerRef}
            className='absolute top-0 z-20 w-screen h-screen bg-gray-300/60'
            onClick={closeOnClick}
          >
            <aside className='w-3/4 h-full overflow-auto bg-white shadow-md border-r'>
              <div className='sticky top-0 flex justify-between items-center bg-white border-b px-2 py-3'>
                <Link
                  className='flex items-center gap-2'
                  href='/my-info'
                >
                  <div className='relative'>
                    <Photo
                      className='w-8 h-8'
                      image={profile}
                      avatar
                    />

                    {getUserRole() === USER_ROLES.super || (
                      <div className='absolute -bottom-1 -right-1 bg-gray-400 rounded-full'>
                        {userLevel(18)}
                      </div>
                    )}
                  </div>

                  {getUserRole() === USER_ROLES.super ? (
                    'SUPER ADMIN'
                  ) : (
                    <b className='leading-tight'>
                      {firstName ? firstName : lastName}
                    </b>
                  )}
                </Link>

                <button
                  className='normal_btn px-[6px]'
                  onClick={logoutHandler}
                >
                  <LogoutIcon />
                </button>
              </div>

              <div className='flex flex-col py-2'>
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
