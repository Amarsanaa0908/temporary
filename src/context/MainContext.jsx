'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useRouter } from 'next/navigation';
import { getToken, setUserStatus } from '@/lib/auth';
import { apiList, callGet, callPost } from '@/axios/api';
import { useAlert } from './AlertContext';
import { CheckedFill } from '@/utils/icons';

const MainContext = createContext();

export const MainProvider = ({ children }) => {
  const router = useRouter();

  const { showAlert, hideAlert } = useAlert();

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
    callPost(
      `${apiList.payment}/free`, //a34cb795-e3aa-4121-8626-bd54f36aefb1
      {},
      true
    ).then((res) => {
      if (res?.status) {
        showAlert({
          width: 400,
          icon: (
            <CheckedFill
              color='green'
              size={24}
            />
          ),
          title: 'Амжилттай',
          content: 'Таны урамшууллын багц идэвхэжлээ',
          yesText: 'Ойлголоо',
          borderColor: 'green',
          hiddenNoButton: true,
          onYes: () => {
            fetchUserStatus();

            setIsLoading(true);
            router.push('/package-info');
            hideAlert();
          },
        });
      } else {
        showAlert({
          width: 400,
          content: res.msg[0],
          yesText: 'Ойлголоо',
          hiddenNoButton: true,
          onYes: () => {
            gotoDashboard && router.push('/dashboard');
            hideAlert();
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
      value={useMemo(
        () => ({
          reload,
          userInfo,
          setReload,
          fecthUserInfo,
          fetchUserStatus,
          activeWelcomeFree,
        }),
        [
          reload,
          userInfo,
          setReload,
          fecthUserInfo,
          fetchUserStatus,
          activeWelcomeFree,
        ]
      )}
    >
      {children}
    </MainContext.Provider>
  );
};

export const useMainContext = () => useContext(MainContext);
