import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { USER_ROLES, USER_STATUS } from '@/lib/constants';
import { destroyTokens, getUserRole } from '@/lib/auth';
import { fetchMenu } from '@/lib/helper';
import { Modal, Photo } from '@/ui';
import { useMainContext } from '@/context/MainContext';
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

const ICON_MIN_WIDTH = 'min-w-[48px]';

const Sidebar = ({ smallMenu, smallMenuHandler }) => {
  const pathname = usePathname();

  const { userInfo, userStatus, verified } = useMainContext();

  const [menu, setMenu] = useState([]);

  useEffect(() => {
    fetchMenu(setMenu);
  }, [fetchMenu]);

  const getItem = (_item) => {
    return (
      <MenuItem
        key={_item.id}
        smallMenu={smallMenu}
        ICON_MIN_WIDTH={ICON_MIN_WIDTH}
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
        ICON_MIN_WIDTH={ICON_MIN_WIDTH}
        {..._item}
      />
    );
  };

  const showPackageChecker = () => {
    return (
      getUserRole() === USER_ROLES.organization ||
      getUserRole() === USER_ROLES.branch ||
      getUserRole() === USER_ROLES.individual
    );
  };

  const logoutHandler = () => {
    Modal.warning({
      content: 'Та гарахдаа итгэлтэй байна уу?',
      widthFit: true,
      yesOnClick: destroyTokens,
    });
  };

  const renderBadgeNumber = () => {
    let count;

    if (userInfo?.cnt > 0) {
      const { cnt } = userInfo;

      count = cnt > 9 ? '9+' : cnt;
    }

    if (count) {
      return {
        count,
        view: (
          <p className='absolute -top-1 -right-[6px] h-[14px] grid place-content-center bg-red-500 text-white text-[10px] rounded-[100px] px-1 py-px'>
            <span
              className={
                smallMenu && userInfo?.cnt > 0 ? 'sm:animate-bell' : ''
              }
            >
              {count}
            </span>
          </p>
        ),
      };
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
    let level;

    if (userStatus !== USER_STATUS.normal) {
      level = '2';
    } else if (userStatus === USER_STATUS.normal && verified !== 'APPROVED') {
      level = '3';
    } else if (userStatus === USER_STATUS.normal && verified === 'APPROVED') {
      level = 'ok';
    }

    switch (level) {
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
            <VerifyFill size={size >= 32 ? 28 : size} />
          </div>
        );

      default:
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
    }
  };

  return (
    <>
      <MobileSbar
        profile={userInfo?.profileImage}
        firstName={userInfo?.firstName}
        lastName={userInfo?.lastName}
        renderBadgeNumber={renderBadgeNumber}
        menu={renderMenu()}
        showPackage={showPackageChecker()}
        userLevel={renderUserLevel}
        logoutHandler={logoutHandler}
      />

      <aside
        className={[
          'linear_effect hidden sm:block fixed top-0 z-20 h-screen py-5 pl-5',
          smallMenu ? 'w-small_menu' : 'w-menu',
        ].join(' ')}
      >
        <nav className='relative h-full rounded-3xl shadow-[0_0_24px_0_#0E0E0E1F]'>
          <div className='linear_effect h-[50px] flex justify-between px-4 pt-3'>
            <Link
              className='flex items-center text-nowrap overflow-hidden hover:text-dark'
              href='/'
            >
              <span
                className={[
                  'linear_effect flex justify-center mr-2',
                  smallMenu ? ICON_MIN_WIDTH : '',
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

            <div className='flex items-center gap-2'>
              {getUserRole() === USER_ROLES.super || smallMenu || (
                <Link
                  className={[
                    'normal_btn relative w-8 h-8 grid place-content-center rounded-xl hover:border-primary',
                    getUserRole() !== USER_ROLES.company &&
                    userStatus === USER_STATUS.unpaid
                      ? 'cursor-not-allowed'
                      : 'click_effect',
                  ].join(' ')}
                  href='/notification'
                  onClick={(e) =>
                    getUserRole() !== USER_ROLES.company &&
                    userStatus === USER_STATUS.unpaid &&
                    e.preventDefault()
                  }
                >
                  <span className={userInfo?.cnt > 0 ? 'animate-bell' : ''}>
                    <DollIcon
                      color={
                        pathname === '/notification'
                          ? 'var(--primary-color)'
                          : `var(${
                              getUserRole() !== USER_ROLES.company &&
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

              <button
                className={[
                  'group normal_btn w-[32px] h-[32px] rounded-xl p-0',
                  smallMenu ? 'absolute -right-4.5' : '',
                ].join(' ')}
                onClick={smallMenuHandler}
              >
                <ChevronDoubleArrow
                  styles='stroke-dark group-hover:stroke-primary'
                  rotate={smallMenu ? 'right' : ''}
                />

                {smallMenu &&
                  getUserRole() !== USER_ROLES.super &&
                  renderBadgeNumber()?.view}
              </button>
            </div>
          </div>

          <div
            className={[
              'group/menu linear_effect w-full overflow-auto bg-white py-2 mt-1',
              smallMenu
                ? 'hover:w-[280px] rounded-r-2xl hover:shadow-[0_0_24px_0_#0E0E0E1F]'
                : '',
            ].join(' ')}
            style={{
              /* calc(100vh - [sidebar's Y padding] - [header's height] - [footer's height]) */
              height: `calc(100vh - 44px - 50px - ${
                showPackageChecker() ? '160px' : '120px'
              })`,
            }}
          >
            <div className='flex flex-col gap-1'>{renderMenu()}</div>
          </div>

          <div
            className={[
              'group/footer linear_effect absolute bottom-0 w-full flex flex-col justify-center bg-white rounded-b-3xl',
              showPackageChecker() ? 'h-[160px]' : 'h-[120px]',
              smallMenu
                ? 'px-4 hover:w-[280px] hover:shadow-[0_0_24px_0_#0E0E0E1F] hover:rounded-tr-2xl'
                : 'px-2',
            ].join(' ')}
          >
            {showPackageChecker() && (
              <Link
                className={[
                  'flex items-center text-sm rounded-lg text-nowrap overflow-hidden py-2 hover:bg-[#F6F0FF]',
                  pathname === '/package-info' ? 'text-primary' : '',
                ].join(' ')}
                href={
                  userStatus === USER_STATUS.unpaid
                    ? '/payment?type=buy'
                    : '/package-info'
                }
              >
                <span
                  className={[
                    'linear_effect flex justify-center',
                    ICON_MIN_WIDTH,
                    smallMenu ? 'mr-4 group-hover/footer:mr-0' : '',
                  ].join(' ')}
                >
                  <WalletPackageIcon
                    active={
                      pathname === '/package-info' ||
                      String(pathname).includes('/payment')
                    }
                  />
                </span>

                <span className='font-light'>Миний багц</span>
              </Link>
            )}

            <button
              className='text_btn group w-full justify-start overflow-hidden text-sm py-2 mt-2 hover:bg-orange-400'
              onClick={logoutHandler}
            >
              <span
                className={[
                  'linear_effect flex justify-center',
                  ICON_MIN_WIDTH,
                  smallMenu ? 'mr-4 group-hover/footer:mr-0' : '',
                ].join(' ')}
              >
                <LogoutIcon />
              </span>

              <span className='font-light group-hover:text-white'>Гарах</span>
            </button>

            <div className='w-full h-[2px] bg-light_grey my-2' />

            <Link
              className='flex justify-between items-center text-nowrap overflow-hidden mt-1'
              href='/my-info'
            >
              <div className='flex items-center gap-2 text-sm rounded-lg hover:bg-white'>
                <span
                  className={[
                    'linear_effect flex justify-center hover:opacity-65',
                    smallMenu ? 'mr-4 group-hover/footer:mr-2' : '',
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

                <span className='w-40 flex flex-col'>
                  <p className='truncate'>
                    {getUserRole() === USER_ROLES.super
                      ? 'SUPER ADMIN'
                      : userInfo?.lastName}
                  </p>
                  <b className='truncate'>{userInfo?.firstName}</b>
                </span>
              </div>

              {getUserRole() === USER_ROLES.super ||
                getUserRole() === USER_ROLES.company ||
                smallMenu ||
                renderUserLevel()}
            </Link>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
