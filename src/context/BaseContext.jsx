'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { UNAUTH_PAGES } from '@/lib/helper';

const BaseContext = createContext();

export const BaseProvider = ({ children }) => {
  const pathname = usePathname();

  const [isUser, setIsUser] = useState();

  useEffect(() => {
    if (pathname === '/login' || pathname === '/register') {
      setIsUser(false);
    } else if (UNAUTH_PAGES.includes(pathname) || pathname === '/') {
      setIsUser(true);
    }
  }, [pathname]);

  const renderChildren = () => {
    if (pathname === '/' || pathname === '/login' || pathname === '/register') {
      if (typeof isUser === 'boolean') {
        return children;
      } else {
        return (
          <div className='fixed z-load_box w-full h-full grid place-content-center bg-white'>
            <img
              src='/images/logo_loader.gif'
              style={{ width: 152 }}
            />
          </div>
        );
      }
    } else {
      return children;
    }
  };

  return (
    <BaseContext.Provider
      value={useMemo(
        () => ({
          isUser,
          setIsUser,
        }),
        [isUser, setIsUser]
      )}
    >
      {renderChildren()}
    </BaseContext.Provider>
  );
};

export const useBaseContext = () => useContext(BaseContext);
