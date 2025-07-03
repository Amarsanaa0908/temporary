'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  TbLayoutDashboard,
  TbPower,
  TbSortDescending,
  TbClipboardList,
  TbUser,
  TbWallet,
  TbUserDown,
} from 'react-icons/tb';
import { USER_ROLES, USER_STATUS } from '@/lib/constants';
import { destroyTokens, getUserRole, getToken } from '@/lib/auth';
// import { UNAUTH_PAGES } from '@/lib/helper';
import { useBaseContext } from '@/context/BaseContext';
import { useMainContext } from '@/context/MainContext';
import { Modal, Photo, Popover, Tooltip } from '@/ui';

const Header = ({ onFreePromo, onBooking, onThanks }) => {
  const { authPages, isUser, setIsUser } = useBaseContext();
  const { userInfo, userStatus } = useMainContext();

  const router = useRouter();
  const pathname = usePathname();

  const [token, setToken] = useState('');
  const [role, setRole] = useState('');

  useEffect(() => {
    setToken(getToken());
    setRole(getUserRole());
  }, []);

  const modeHandler = (mode) => {
    if (mode === 'user') {
      setIsUser(true);
    } else {
      setIsUser(false);
    }
  };

  const logoutHandler = () => {
    Modal.warning({
      content: 'Та гарахдаа итгэлтэй байна уу?',
      widthFit: true,
      yesOnClick: () => destroyTokens(onFreePromo || onBooking || onThanks),
    });
  };

  const renderAuthIcon = () => {
    let nextURL = '';

    switch (userStatus) {
      case USER_STATUS.register:
        nextURL = '/register/info';
        break;

      case USER_STATUS.file:
      case USER_STATUS.fileCheck:
        nextURL = '/register/verification';
        break;

      default:
        nextURL = `${role === USER_ROLES.super ? '/admin' : ''}/dashboard`;
    }

    let username = '';

    if (userInfo?.lastName) {
      username += `${String(userInfo.lastName).slice(0, 1)}. `;
    }

    userInfo?.firstName && (username += userInfo.firstName);

    let authIcon = (
      <Popover
        content={
          <div className='relative flex items-center bg-primary rounded-full'>
            <figure
              className={[
                'bg-primary rounded-full p-[2px]',
                username ? 'xs:absolute' : '',
              ].join(' ')}
            >
              <Photo
                className='w-8 h-8'
                image={userInfo?.profileImage}
                avatar
              />
            </figure>

            {username && (
              <p className='hidden xs:block text-white text-sm rounded-full pl-[38px] pr-2 py-1 ml-1'>
                {username}
              </p>
            )}
          </div>
        }
        contentRadius={12}
        topSpace={10}
      >
        <div className='flex flex-col gap-1 text-nowrap p-[2px]'>
          <Link
            className='group flex gap-2 rounded-lg px-2 pl-[6px] py-1 hover:bg-primary hover:text-white'
            href={`${role === USER_ROLES.super ? '/admin' : ''}/dashboard`}
          >
            <span className='min-w-[22px] h-[22px] grid place-content-center bg-zinc-300 rounded-full group-hover:bg-primary'>
              <TbLayoutDashboard color='white' />
            </span>
            Хяналтын самбар
          </Link>

          {role === USER_ROLES.super || (
            <Link
              className='group flex gap-2 rounded-lg px-2 pl-[6px] py-1 hover:bg-primary hover:text-white'
              href='/package-info'
            >
              <span className='min-w-[22px] h-[22px] grid place-content-center bg-zinc-300 rounded-full group-hover:bg-primary'>
                <TbWallet color='white' />
              </span>
              Миний багц
            </Link>
          )}

          <Link
            className='group flex gap-2 rounded-lg px-2 pl-[6px] py-1 hover:bg-primary hover:text-white'
            href='/my-info'
          >
            <span className='min-w-[22px] h-[22px] grid place-content-center bg-zinc-300 rounded-full group-hover:bg-primary'>
              <TbUser color='white' />
            </span>
            Профайл
          </Link>

          <button
            className='text_btn click_effect w-full justify-start gap-2 text-orange-400 px-2 py-1 mt-[6px] hover:bg-orange-400 hover:text-white'
            onClick={logoutHandler}
          >
            <span className='min-w-[22px] h-[22px] grid place-content-center bg-orange-400 rounded-full'>
              <TbPower color='white' />
            </span>
            Гарах
          </button>
        </div>
      </Popover>

      // <div className='relative group/wrapper'>
      //   <Link
      //     className='group/link click_effect relative h-auto flex items-center bg-primary rounded-full'
      //     href={`${role === USER_ROLES.super ? '/admin' : ''}/dashboard`}
      //   >
      //     <figure className='lg:absolute bg-primary rounded-full p-[2px]'>
      //       <Photo
      //         className='w-8 h-8'
      //         image={userInfo?.profileImage}
      //         avatar
      //       />
      //     </figure>

      //     <p className='hidden lg:block text-white text-sm pl-[38px] pr-2 py-1 rounded-full'>
      //       Хяналтын самбар
      //     </p>
      //   </Link>

      //   <div
      //     className={[
      //       'absolute -left-full -translate-x-1/2 w-fit invisible group-hover/wrapper:visible pt-[6px]',
      //       'lg:left-0 lg:translate-x-0 lg:w-full lg:pt-[10px]',
      //     ].join(' ')}
      //   >
      //     <div className='flex flex-col gap-1 bg-white rounded-xl shadow text-nowrap p-1'>
      //       {role === USER_ROLES.super || (
      //         <Link
      //           className='group flex gap-2 rounded-lg px-2 pl-[6px] py-1 hover:bg-primary hover:text-white'
      //           href='/package-info'
      //         >
      //           <span className='min-w-[22px] h-[22px] grid place-content-center bg-zinc-300 rounded-full group-hover:bg-primary'>
      //             <TbWallet color='white' />
      //           </span>
      //           Миний багц
      //         </Link>
      //       )}

      //       <Link
      //         className='group flex gap-2 rounded-lg px-2 pl-[6px] py-1 hover:bg-primary hover:text-white'
      //         href='/my-info'
      //       >
      //         <span className='min-w-[22px] h-[22px] grid place-content-center bg-zinc-300 rounded-full group-hover:bg-primary'>
      //           <TbUser color='white' />
      //         </span>
      //         Профайл
      //       </Link>

      //       <button
      //         className='text_btn click_effect w-full justify-start gap-2 text-orange-400 px-2 py-1 mt-[6px] hover:bg-orange-400 hover:text-white'
      //         onClick={logoutHandler}
      //       >
      //         <span className='min-w-[22px] h-[22px] grid place-content-center bg-orange-400 rounded-full'>
      //           <TbPower color='white' />
      //         </span>
      //         Гарах
      //       </button>
      //     </div>
      //   </div>
      // </div>
    );

    if (
      userStatus === USER_STATUS.register ||
      userStatus === USER_STATUS.file ||
      userStatus === USER_STATUS.fileCheck
    ) {
      if (
        // UNAUTH_PAGES.includes(pathname)
        !authPages?.includes(pathname)
      ) {
        authIcon = (
          <Popover
            content={
              <div className='bg-primary text-white hover:text-gray-300 rounded-full p-[6px]'>
                <TbUserDown size={18} />
              </div>
            }
            contentRadius={12}
          >
            <div className='p-[2px]'>
              <Link
                className='group flex gap-2 rounded-lg px-2 pl-[6px] py-1 hover:bg-primary hover:text-white'
                href={nextURL}
              >
                <span className='min-w-[22px] h-[22px] grid place-content-center bg-zinc-300 rounded-full group-hover:bg-primary'>
                  <TbClipboardList
                    color='white'
                    size={18}
                  />
                </span>
                Бүртгэл
              </Link>

              <button
                className='text_btn click_effect w-full justify-start gap-2 text-orange-400 px-2 py-1 mt-1 hover:bg-orange-400 hover:text-white'
                onClick={logoutHandler}
              >
                <span className='min-w-[22px] h-[22px] grid place-content-center bg-orange-400 rounded-full'>
                  <TbPower
                    color='white'
                    size={18}
                  />
                </span>
                Гарах
              </button>
            </div>
          </Popover>
        );
      } else {
        authIcon = (
          <Tooltip
            content='Системээс гарах'
            placement='right'
          >
            <button
              className='first_btn h-auto rounded-full p-[10px] hover:bg-primary hover:text-gray-300'
              onClick={logoutHandler}
            >
              <TbPower />
            </button>
          </Tooltip>
        );
      }
    }

    return authIcon;
  };

  return (
    <header
      style={{ gridArea: 'header' }}
      className={[
        'fixed top-0 z-50 w-full h-header flex justify-between items-center bg-white border-b border-white px-4 md:px-10',
        onFreePromo ? 'shadow-sm' : 'background_img_1',
      ].join(' ')}
    >
      <div className='flex justify-between lg:justify-normal items-center gap-2 lg:gap-8'>
        <Link href='/'>
          <Photo
            className='w-24'
            image='/images/logo_black_name.svg'
            noIMG_URL
          />
        </Link>

        <div className='hidden lg:flex gap-2 text-sm'>
          <Link
            className={[
              'rounded-full px-2 py-[2px]',
              pathname === '/welcome-free/info'
                ? 'bg-primary/40 text-white hover:text-white'
                : 'text-gray-500',
            ].join(' ')}
            href='/welcome-free/info'
          >
            Үнэ
          </Link>

          <Link
            className='text-gray-500 px-2 py-[2px]'
            href='/welcome-free'
          >
            Урамшуулал
          </Link>

          <a
            className='text-gray-500 px-2 py-[2px]'
            href='https://onelink.to/5ttqsq'
            target='_blank'
            rel='noopener noreferrer'
          >
            Апп татах
          </a>
        </div>

        <div className='lg:hidden'>
          <Popover
            content={
              <div className='text-primary bg-white border rounded-lg px-[6px] py-1'>
                <TbSortDescending size={18} />
              </div>
            }
          >
            <div className='flex flex-col gap-2 text-sm py-1'>
              <Link
                className='text-gray-500 rounded-full px-2 py-[2px] hover:bg-gray-300 hover:text-dark'
                href='/welcome-free/info'
              >
                Үнэ
              </Link>

              <Link
                className='text-gray-500 rounded-full px-2 py-[2px] hover:bg-gray-300 hover:text-dark'
                href='/welcome-free'
              >
                Урамшуулал
              </Link>

              <a
                className='text-gray-500 rounded-full px-2 py-[2px] hover:bg-gray-300 hover:text-dark'
                href='https://onelink.to/5ttqsq'
                target='_blank'
                rel='noopener noreferrer'
              >
                Апп татах
              </a>
            </div>
          </Popover>
        </div>
      </div>

      {token ? (
        renderAuthIcon()
      ) : (
        <>
          {onBooking || onFreePromo ? (
            <Link
              className={[
                'click_effect text-sm rounded-full outline outline-2 px-3 py-1 hover:outline-primary',
                onBooking
                  ? 'bg-[linear-gradient(136deg,_#b947ff_-14.36%,_#4a19d6_52.52%,_#33b3ca_122.64%)] text-white outline-transparent hover:bg-[linear-gradient(0deg,_#fff,_#fff,_#fff)]'
                  : '',
                onFreePromo ? 'outline-gray-200' : '',
              ].join(' ')}
              href='/register'
            >
              Бүртгүүлэх
            </Link>
          ) : (
            <>
              <div className='hidden lg:flex gap-6'>
                <div className='flex gap-1 border border-dark_grey rounded-full p-1'>
                  <button
                    className={[
                      'h-auto rounded-full px-2',
                      isUser ? 'third_btn' : 'text_btn text-gray-500',
                    ].join(' ')}
                    onClick={() => modeHandler('user')}
                  >
                    Хэрэглэгч
                  </button>
                  <button
                    className={[
                      'h-auto rounded-full px-2',
                      isUser ? 'text_btn text-gray-500' : 'third_btn',
                    ].join(' ')}
                    onClick={() => modeHandler('business')}
                  >
                    Бизнес
                  </button>
                </div>

                {isUser || (
                  <div className='flex gap-3'>
                    <button
                      className='text_btn click_effect !w-full text-primary hover:opacity-60'
                      onClick={() => router.push('/login')}
                    >
                      Нэвтрэх
                    </button>
                    <button onClick={() => router.push('/register')}>
                      Бүртгүүлэх
                    </button>
                  </div>
                )}
              </div>

              <div className='lg:hidden'>
                <Popover
                  content={
                    <div className='text-primary bg-white border rounded-lg px-[6px] py-1'>
                      <TbUserDown size={20} />
                    </div>
                  }
                  contentRadius={isUser ? 52 : 12}
                >
                  <div className='flex flex-col p-1'>
                    <div className='flex gap-1 '>
                      <button
                        className={[
                          'h-auto rounded-full px-2',
                          isUser ? 'third_btn' : 'text_btn text-gray-500',
                        ].join(' ')}
                        onClick={() => modeHandler('user')}
                      >
                        Хэрэглэгч
                      </button>

                      <button
                        className={[
                          'h-auto rounded-full px-2',
                          isUser ? 'text_btn text-gray-500' : 'third_btn',
                        ].join(' ')}
                        onClick={() => modeHandler('business')}
                      >
                        Бизнес
                      </button>
                    </div>

                    {isUser || (
                      <div className='flex flex-col items-center gap-3 border-t pt-2 mt-2 mb-1'>
                        <button
                          className='text_btn click_effect !w-full text-primary hover:opacity-60'
                          onClick={() => router.push('/login')}
                        >
                          Нэвтрэх
                        </button>
                        <button onClick={() => router.push('/register')}>
                          Бүртгүүлэх
                        </button>
                      </div>
                    )}
                  </div>
                </Popover>
              </div>
            </>
          )}
        </>
      )}
    </header>
  );
};

export default Header;
