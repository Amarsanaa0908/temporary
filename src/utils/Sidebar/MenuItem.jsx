'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { GoChevronDown, GoDotFill } from 'react-icons/go';
import { USER_ROLES, USER_STATUS } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { GetMenuIcon } from '../icons';
import { useMainContext } from '@/context/MainContext';

const MenuItem = ({
  smallMenu,
  icon,
  name,
  link,
  subMenu = [],
  fromSub = false,
  ICON_MIN_WIDTH,
}) => {
  const { userStatus } = useMainContext();

  const router = useRouter();
  const pathname = usePathname();

  const [isOpenMenu, setIsOpenMenu] = useState(false);

  const checkEnabledLink = () => {
    if (
      link &&
      ((link === '/settings' && userStatus !== USER_STATUS.unpaid) ||
        (link === '/package-info' && userStatus !== USER_STATUS.unpaid))
    ) {
      return true;
    }

    if (
      userStatus === USER_STATUS.info ||
      userStatus === USER_STATUS.career ||
      userStatus === USER_STATUS.service ||
      userStatus === USER_STATUS.employee ||
      userStatus === USER_STATUS.timetable ||
      userStatus === USER_STATUS.order ||
      (userStatus === USER_STATUS.unpaid &&
        getUserRole() !== USER_ROLES.company)
    ) {
      return false;
    } else {
      return true;
    }
  };

  const checkMenuIsActive = () => {
    if (checkEnabledLink()) {
      if (subMenu?.length > 0) {
        const parentIdx = getUserRole() === USER_ROLES.super ? 2 : 1;
        const parentName = String(subMenu[0].link).split('/')[parentIdx];

        const parentPath = String(pathname).split('/')[parentIdx];

        return parentPath === parentName;
      }

      return (
        String(pathname).includes(link) &&
        String(pathname).split('/')[1] === String(link).split('/')[1]
      );
    }
  };

  const onClickHandler = () => {
    if (subMenu.length > 0) {
      setIsOpenMenu((prev) => !prev);
    } else {
      router.push(link);
    }
  };

  return (
    <div className={['overflow-hidden', smallMenu ? 'px-4' : 'px-2'].join(' ')}>
      <button
        className={[
          'text_btn w-full hover:bg-[#F6F0FF] disabled:bg-transparent',
          checkMenuIsActive() ? 'text-primary' : '',
          checkEnabledLink() ? '' : '!text-zinc-400',
          subMenu.length > 0 ? 'pr-2' : '',
          isOpenMenu
            ? `bg-zinc-100/60 ${
                smallMenu ? 'group-hover/menu:rounded-b-none' : 'rounded-b-none'
              }`
            : '',
          fromSub ? 'py-[6px]' : 'py-2',
        ].join(' ')}
        disabled={!checkEnabledLink()}
        onClick={onClickHandler}
      >
        <div className='w-full flex items-center text-sm font-thin'>
          {icon === 'SmallDashOutlined' ? (
            <span className='min-w-4 ml-1 mr-2'>
              <GoDotFill />
            </span>
          ) : (
            <span
              className={[
                'linear_effect flex justify-center',
                ICON_MIN_WIDTH,
                smallMenu ? 'mr-4 group-hover/menu:mr-0' : '',
              ].join(' ')}
            >
              <GetMenuIcon
                name={icon}
                active={checkMenuIsActive()}
              />
            </span>
          )}

          <span>{name}</span>
        </div>

        {subMenu.length > 0 && (
          <GoChevronDown
            size={20}
            style={{
              transition: 'transform ease-out 0.5s',
              transform: `rotate(${isOpenMenu ? '-180' : '0'}deg)`,
            }}
          />
        )}
      </button>

      {subMenu.length > 0 && (
        <div
          className={[
            'linear_effect w-full flex-col gap-1 rounded-b-xl bg-zinc-100/60 pt-1 pb-2 pl-8',
            isOpenMenu
              ? `${smallMenu ? 'hidden group-hover/menu:flex' : 'flex'}`
              : 'hidden',
          ].join(' ')}
        >
          {subMenu.map((item) => (
            <MenuItem
              key={item.id}
              fromSub
              {...item}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuItem;
