'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useRouter } from 'next/navigation';
import { getToken, setUserStatus } from '@/lib/auth';
import { Modal } from '@/ui';
import { apiList, callGet, callPost } from '@/axios/api';

const MainContext = createContext();

export const MainProvider = ({ children }) => {
  const router = useRouter();

  const [reload, setReload] = useState(false);
  const [userInfo, setUserInfo] = useState();

  const fecthUserInfo = useCallback(() => {
    if (getToken()) {
      callGet(`${apiList.user}/info`).then((res) => {
        if (res?.status) {
          setUserInfo(res.data);
        }
      });
    }
  }, []);

  const fetchUserStatus = useCallback(() => {
    if (getToken()) {
      callGet(`${apiList.user}/status`).then((res) => {
        if (res?.status) {
          setUserStatus(res.data.status);
        }
      });
    }
  }, []);

  const activeWelcomeFree = (setIsLoading, gotoDashboard = false) => {
    callPost(`${apiList.payment}/welcome`, {}, true).then((res) => {
      if (res?.code === '0000') {
        Modal.confirm({
          title: null,
          content: 'Таны урамшууллын багц идэвхэжлээ',
          yesText: 'Ойлголоо',
          hiddenNoButton: true,
          yesOnClick: (id) => {
            fetchUserStatus();

            setIsLoading(true);
            router.push('/package-info');

            Modal.hide(id);
            Modal.hide('UNPAID_ERROR_MODAL');
          },
        });
      } else {
        Modal.error({
          content: res.msg[0],
          yesText: 'Ойлголоо',
          hiddenNoButton: true,
          yesOnClick: (id) => {
            gotoDashboard && router.push('/dashboard');

            Modal.hide(id);
          },
        });
      }

      setIsLoading(false);
    });
  };

  useEffect(() => {
    fetchUserStatus();
  }, [fetchUserStatus]);

  return (
    <MainContext.Provider
      value={{
        reload,
        userInfo,
        setReload,
        fecthUserInfo,
        fetchUserStatus,
        activeWelcomeFree,
      }}
    >
      {children}
    </MainContext.Provider>
  );
};

export const useMainContext = () => useContext(MainContext);
