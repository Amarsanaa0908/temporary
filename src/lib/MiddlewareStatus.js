'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useMainContext } from '@/context/MainContext';
import { USER_ROLES, USER_STATUS } from './constants';
import { getToken, getUserRole } from './auth';
import { checkAuthPage, unauthPages } from './helper';
import { Modal } from '@/ui';

const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE;

const MiddlewareStatus = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();

  const { reload, userStatus, setReload } = useMainContext();

  useEffect(() => {
    const isAuthPage = checkAuthPage();
    const token = getToken();
    const userRole = getUserRole();

    if (!isAuthPage) {
      router.push('/login');
    } else if (
      token &&
      (pathname === '/login' ||
        pathname === '/register' ||
        pathname === '/reset-password')
    ) {
      router.push(
        (userRole === USER_ROLES.super ? '/admin' : '') + '/dashboard'
      );
    } else {
      setReload(false);
    }
  }, [userStatus, pathname]);

  const handleStatusActions = () => {
    if (!unauthPages.includes(pathname)) {
      switch (userStatus) {
        case USER_STATUS.firstLogin:
          Modal.warning({
            title: 'Timex.mn-д тавтай морилно уу',
            content:
              'Салбартай байгууллагын эрхээр нэгдсэн мэдээлэл хүлээн авахын тулд бүртгэсэн салбар тус бүр Timex Business багц идэвхжүүлэх шаардлагатайг анхаарна уу!',
            yesText: 'Ойлголоо',
            hiddenNoButton: true,
            yesOnClick: Modal.hide,
          });
          break;

        case USER_STATUS.unpaid:
          if (
            getUserRole() !== USER_ROLES.company &&
            pathname !== '/payment' &&
            pathname !== '/my-info'
          ) {
            Modal.error({
              id: 'UNPAID_ERROR_MODAL',
              zIndex: 40,
              width: 520,
              title: 'Төлөлт хийгдээгүй байна',
              content:
                getUserRole() === USER_ROLES.branch
                  ? 'Салбартай байгууллагын эрхээр нэгдсэн мэдээлэл хүлээн авахын тулд бүртгэсэн салбар тус бүр Timex Business багц идэвхжүүлэх шаардлагатайг анхаарна уу!'
                  : 'Та төлбөр төлөлтөө хийснээр хяналтын самбар болон захиалгын дэлгэцээ удирдаж, захиалга хүлээн авах боломжтой.',
              yesText: 'Ойлголоо',
              hiddenNoButton: true,
              yesOnClick: () => window.location.replace('/payment?type=buy'),
            });
          }
          break;

        case USER_STATUS.contract:
          Modal.warning({
            title: 'Таны үйлчилгээний эрх нээгдээгүй байна',
            content: (
              <span>
                <p>
                  Манай борлуулалтын албанаас холбогдтол түр хүлээнэ үү. Хэрвээ
                  холбогдохыг хүсвэл доорх дугаараар холбогдоно уу.
                </p>
                <p className='font-medium sm:text-end mt-2'>{CONTACT_PHONE}</p>
              </span>
            ),
            yesText: 'За',
            noText: 'Хаах',
            yesOnClick: (id) => {
              router.push('/dashboard');
              Modal.hide(id);
            },
          });
          break;

        default:
          break;
      }
    }
  };

  useEffect(() => {
    if (userStatus === USER_STATUS.register && pathname === '/dashboard') {
      router.push('/register/info');
    }

    handleStatusActions();
  }, [userStatus, pathname]);

  return reload || children;
};

export default MiddlewareStatus;
