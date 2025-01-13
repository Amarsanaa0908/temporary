import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { destroyTokens, getUserRole, getUserStatus } from '@/lib/auth';
import { fetchMenu } from '@/lib/helper';
import { Photo } from '@/ui';
import {
  ChevronDoubleArrow,
  LogoutIcon,
  DollIcon,
  UserLevel_1,
  UserLevel_2,
  UserLevel_3,
  VerifyFill,
  WalletPackageIcon,
} from '../icons';
import MobileSbar from './MobileSbar';
import MenuItem from './MenuItem';

const MENU_WIDTH = 'w-[260px]';
const SMALL_MENU_WIDTH = 'w-[80px]';
const MIN_ICON_WIDTH = 'min-w-[42px]';
const SMALL_MIN_ICON_WIDTH = 'min-w-[80px]';

const Sidebar = ({ smallMenu, smallMenuHandler }) => {
  const pathname = usePathname();

  const { userInfo, setReload, fecthUserInfo } = useMainContext();
  const { showAlert, hideAlert } = useAlert();

  const [role, setRole] = useState('');
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    setRole(getUserRole());

    fecthUserInfo();
    fetchMenu(setMenu);
  }, [fecthUserInfo, fetchMenu]);

  const getItem = (_item) => {
    return (
      <MenuItem
        key={_item.id}
        smallMenu={smallMenu}
        MIN_ICON_WIDTH={MIN_ICON_WIDTH}
        SMALL_MIN_ICON_WIDTH={SMALL_MIN_ICON_WIDTH}
        {..._item}
      />
    );
  };

  const getSubMenu = (_item, subMenu) => {
    return (
      <MenuItem
        key={_item.id}
        smallMenu={smallMenu}
        subMenu={subMenu}
        MIN_ICON_WIDTH={MIN_ICON_WIDTH}
        SMALL_MIN_ICON_WIDTH={SMALL_MIN_ICON_WIDTH}
        {..._item}
      />
    );
  };

  const showPackageChecker = () => {
    if (
      role === 'INDIVIDUAL_ADMIN' ||
      role === 'BRANCH_ADMIN' ||
      role === 'ORGANIZATION_ADMIN'
    ) {
      return true;
    } else {
      return false;
    }
  };

  const logoutHandler = () => {
    showAlert({
      width: 400,
      content: 'Та гарахдаа итгэлтэй байна уу?',
      onYes: async () => {
        await hideAlert();
        setReload(true);

        destroyTokens();
      },
    });
  };

  const renderBadgeNumber = () => {
    let badge;

    if (userInfo?.cnt > 0) {
      const { cnt } = userInfo;

      badge = cnt > 9 ? '9+' : cnt;
    }

    if (badge) {
      return (
        <p className='absolute -top-[6px] -right-[10px] h-[14px] grid place-content-center bg-red-500 text-white text-[10px] rounded-[100px] px-1 py-px'>
          {badge}
        </p>
      );
    }
  };

  const renderMenu = () => {
    if (menu?.length > 0) {
      return menu.map((item) => {
        if (item?.children) {
          const { children } = item;

          return getSubMenu(item, children);
        } else {
          return getItem(item);
        }
      });
    }
  };

  const renderUserLevel = (size = 32) => {
    const level = '1';

    switch (level) {
      case '1':
        return (
          <div className='relative w-fit h-fit'>
            <UserLevel_1 size={size} />

            <b
              className={[
                'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-dark',
                size < 32 ? 'text-xs' : '',
              ].join(' ')}
            >
              1
            </b>
          </div>
        );

      case '2':
        return (
          <div className='relative w-fit h-fit'>
            <UserLevel_2 size={size} />

            <b
              className={[
                'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-dark',
                size < 32 ? 'text-xs' : '',
              ].join(' ')}
            >
              2
            </b>
          </div>
        );

      case '3':
        return (
          <div className='relative w-fit h-fit'>
            <UserLevel_3 size={size} />

            <b
              className={[
                'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-dark',
                size < 32 ? 'text-xs' : '',
              ].join(' ')}
            >
              3
            </b>
          </div>
        );

      case 'ok':
        return (
          <div className=' w-fit h-fit'>
            <VerifyFill size={size >= 32 ? 24 : size} />
          </div>
        );
    }
  };

  return (
    <>
      <MobileSbar
        role={role}
        profile={userInfo?.profileImage}
        firstName={userInfo?.firstName}
        lastName={userInfo?.lastName}
        badgeNumber={renderBadgeNumber()}
        menu={renderMenu()}
        showPackage={showPackageChecker()}
        userLevel={renderUserLevel}
        logoutHandler={logoutHandler}
      />

      <aside
        className={[
          'my_effect hidden sm:block fixed top-0 z-20 h-screen p-5',
          smallMenu ? 'w-small_menu' : 'w-menu',
        ].join(' ')}
      >
        <nav className='relative h-full bg-white rounded-2xl'>
          <div
            className={[
              'my_effect h-[50px] flex justify-between px-2 pt-3',
              smallMenu ? SMALL_MENU_WIDTH : MENU_WIDTH,
            ].join(' ')}
          >
            <Link
              className='flex items-center text-nowrap overflow-hidden hover:text-dark'
              href='/'
            >
              <span
                className={[
                  'my_effect flex justify-center',
                  smallMenu ? `${SMALL_MIN_ICON_WIDTH} pr-4` : MIN_ICON_WIDTH,
                ].join(' ')}
              >
                <Photo
                  className='w-8 h-8'
                  image='/images/logo.svg'
                  noIMG_URL
                />
              </span>

              <b className='text-xl'>timex</b>
            </Link>

            <div className='flex items-center gap-3'>
              {role === 'SUPER_ADMIN' || smallMenu || (
                <Link
                  className='normal_btn click_effect relative w-8 h-8 grid place-content-center rounded-xl'
                  href='/notification'
                >
                  <DollIcon />
                  {renderBadgeNumber()}
                </Link>
              )}

              <button
                className={[
                  'group normal_btn p-0 w-[32px] h-[32px]',
                  smallMenu ? 'absolute -right-4.5' : '',
                ].join(' ')}
                onClick={smallMenuHandler}
              >
                <ChevronDoubleArrow
                  styles='stroke-dark group-hover:stroke-primary'
                  rotate={smallMenu ? 'right' : ''}
                />

                {smallMenu && role !== 'SUPER_ADMIN' && renderBadgeNumber()}
              </button>
            </div>
          </div>

          <div
            className={[
              'my_effect overflow-auto py-[10px] mt-1',
              smallMenu
                ? `${SMALL_MENU_WIDTH} hover:w-[260px] bg-white rounded-lg hover:shadow`
                : MENU_WIDTH,
            ].join(' ')}
            /* calc(VH - [sidebar's Y padding] - [header's height] - [footer's height]) */
            style={{ height: 'calc(100vh - 44px - 50px - 120px)' }}
          >
            <div className='flex flex-col gap-1'>{renderMenu()}</div>
          </div>

          <div
            className={[
              'my_effect absolute bottom-0 flex flex-col justify-center bg-white rounded-b-2xl px-2',
              showPackageChecker() ? 'h-[160px]' : 'h-[120px]',
              smallMenu
                ? `${SMALL_MENU_WIDTH} hover:w-[260px] hover:shadow hover:rounded-2xl`
                : `${MENU_WIDTH}`,
            ].join(' ')}
          >
            {showPackageChecker() && (
              <Link
                className={[
                  'flex items-center text-sm rounded-lg text-nowrap overflow-hidden py-2 hover:bg-[#F6F0FF]',
                  pathname === '/package-info' ? 'text-primary' : '',
                ].join(' ')}
                href={
                  getUserStatus() === 'STATUS_UNPAID'
                    ? '/payment?type=buy'
                    : '/package-info'
                }
              >
                <span
                  className={[
                    'my_effect flex justify-center',
                    smallMenu ? `${SMALL_MIN_ICON_WIDTH} pr-4` : MIN_ICON_WIDTH,
                  ].join(' ')}
                >
                  <WalletPackageIcon
                    color={
                      pathname === '/package-info'
                        ? 'var(--primary-color)'
                        : '#354558'
                    }
                  />
                </span>

                <span className='font-light'>Багцын мэдээлэл</span>
              </Link>
            )}

            <button
              className='text_btn group w-full justify-start overflow-hidden text-sm py-2 mt-2 hover:bg-orange-400'
              onClick={logoutHandler}
            >
              <span
                className={[
                  'my_effect flex justify-center',
                  smallMenu ? `${SMALL_MIN_ICON_WIDTH} pr-4` : MIN_ICON_WIDTH,
                ].join(' ')}
              >
                <LogoutIcon />
              </span>

              <span className='font-light group-hover:text-white'>Гарах</span>
            </button>

            <hr className='mx-2 my-2' />

            <Link
              className='flex justify-between items-center text-nowrap overflow-hidden mt-1'
              href='/profile'
            >
              <div className='flex items-center text-sm rounded-lg hover:bg-white'>
                <span
                  className={[
                    'my_effect flex justify-center hover:opacity-65',
                    smallMenu ? `${SMALL_MIN_ICON_WIDTH} pr-4` : MIN_ICON_WIDTH,
                  ].join(' ')}
                >
                  <div className='relative m-1'>
                    <Photo
                      className='w-8 h-8'
                      image={userInfo?.profileImage}
                      avatar
                    />

                    {smallMenu && (
                      <div className='absolute -bottom-1 -right-1 bg-gray-400 rounded-full'>
                        {renderUserLevel(18)}
                      </div>
                    )}
                  </div>
                </span>

                <span className='w-40 flex flex-col ml-[6px]'>
                  <p className='truncate'>
                    {role === 'SUPER_ADMIN'
                      ? 'SUPER ADMIN'
                      : userInfo?.lastName}
                  </p>
                  <b className='font-semibold truncate'>
                    {userInfo?.firstName}
                  </b>
                </span>
              </div>

              {role === 'SUPER_ADMIN' || (
                <div className={smallMenu ? 'ml-4' : ''}>
                  {renderUserLevel()}
                </div>
              )}
            </Link>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
