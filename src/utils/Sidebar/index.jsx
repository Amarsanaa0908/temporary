import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { destroyTokens, getRole, getUserStatus } from '@/lib/auth';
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
} from '../icons';
import MobileSbar from './MobileSbar';
import MenuItem from './MenuItem';

let badge = 1;

const MENU_WIDTH = 'w-[260px]';
const SMALL_MENU_WIDTH = 'w-[80px]';
const MIN_ICON_WIDTH = 'min-w-[42px]';
const SMALL_MIN_ICON_WIDTH = 'min-w-[80px]';

const Sidebar = ({ smallMenu, smallMenuHandler }) => {
  const { userInfo, fecthUserInfo } = useMainContext();
  const { showAlert } = useAlert();

  const [role, setRole] = useState('');
  const [userStatus, setUserStatus] = useState('');
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    setRole(getRole());
    setUserStatus(getUserStatus());

    fecthUserInfo();
    fetchMenu(setMenu);
  }, [fecthUserInfo]);

  const checkEnabledLink = (_link) => {
    if (
      _link &&
      ((_link === '/settings' && userStatus !== 'STATUS_UNPAID') ||
        (_link === '/package-info' && userStatus !== 'STATUS_UNPAID') ||
        _link === '/logout')
    ) {
      return true;
    }

    if (
      userStatus === 'STATUS_INFO' ||
      userStatus === 'STATUS_SERVICE' ||
      userStatus === 'STATUS_EMPLOYEE' ||
      userStatus === 'STATUS_TIMETABLE' ||
      userStatus === 'STATUS_ORDER' ||
      userStatus === 'STATUS_UNPAID'
    ) {
      return false;
    } else {
      return true;
    }
  };

  const getItem = (_item) => {
    return (
      <MenuItem
        key={_item.id}
        smallMenu={smallMenu}
        enabledLink={checkEnabledLink()}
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
        enabledLink={checkEnabledLink()}
        MIN_ICON_WIDTH={MIN_ICON_WIDTH}
        SMALL_MIN_ICON_WIDTH={SMALL_MIN_ICON_WIDTH}
        {..._item}
      />
    );
  };

  const logoutHandler = () => {
    showAlert({
      width: 400,
      content: 'Та гарахдаа итгэлтэй байна уу?',
      onYes: () => destroyTokens(),
    });
  };

  const renderBadgeNumber = () => {
    if (badge) {
      return (
        <p className='absolute -top-[6px] -right-[10px] h-[14px] grid place-content-center bg-red-500 text-white text-[10px] rounded-[100px] px-1 py-px'>
          9+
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
        menu={renderMenu()}
        badgeNumber={renderBadgeNumber()}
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
              className='flex items-center gap-1 text-nowrap overflow-hidden hover:text-dark'
              href='/'
            >
              <span
                className={[
                  'my_effect flex justify-center',
                  smallMenu ? `${SMALL_MIN_ICON_WIDTH} pr-4` : MIN_ICON_WIDTH,
                ].join(' ')}
              >
                <Photo
                  width={34}
                  height={34}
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
              'my_effect absolute bottom-0 h-[120px] flex flex-col justify-center bg-white rounded-b-2xl border-t border-gray-100 px-2',
              smallMenu
                ? `${SMALL_MENU_WIDTH} hover:w-[260px] hover:shadow hover:rounded-2xl`
                : `${MENU_WIDTH}`,
            ].join(' ')}
          >
            <button
              className='text_btn group w-full justify-start overflow-hidden text-sm py-2 hover:bg-orange-400'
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
                      width={34}
                      height={34}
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
