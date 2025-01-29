'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useMainContext } from '@/context/MainContext';
import { getUserRole, getUserStatus } from './auth';
import { checkAuthPage, unauthPages } from './helper';
import { Modal } from '@/ui';

const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE;

const MiddlewareStatus = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();

  const { reload, setReload } = useMainContext();

  useEffect(() => {
    setReload(true);

    const isAuthPage = checkAuthPage();

    if (!isAuthPage) {
      window.location.replace('/login');
    } else {
      setReload(false);
    }
  }, []);

  const handleStatusActions = () => {
    switch (getUserStatus()) {
      case 'STATUS_FIRST_LOGIN':
        Modal.warning({
          title: 'Timex.mn-д тавтай морилно уу',
          content:
            'Салбартай байгууллагын эрхээр нэгдсэн мэдээлэл хүлээн авахын тулд бүртгэсэн салбар тус бүр Timex Business багц идэвхжүүлэх шаардлагатайг анхаарна уу!',
          yesText: 'Ойлголоо',
          hiddenNoButton: true,
          yesOnClick: Modal.hide,
        });
        break;

      case 'STATUS_UNPAID':
        if (
          getUserRole() !== 'COMPANY_ADMIN' &&
          pathname !== '/payment' &&
          pathname !== '/profile'
        ) {
          Modal.error({
            id: 'UNPAID_ERROR_MODAL',
            zIndex: 40,
            width: 520,
            title: 'Төлөлт хийгдээгүй байна',
            content:
              getUserRole() === 'BRANCH_ADMIN'
                ? 'Салбартай байгууллагын эрхээр нэгдсэн мэдээлэл хүлээн авахын тулд бүртгэсэн салбар тус бүр Timex Business багц идэвхжүүлэх шаардлагатайг анхаарна уу!'
                : 'Та төлбөр төлөлтөө хийснээр хяналтын самбар болон захиалгын дэлгэцээ удирдаж, захиалга хүлээн авах боломжтой.',
            yesText: 'Ойлголоо',
            hiddenNoButton: true,
            yesOnClick: () => window.location.replace('/payment?type=buy'),
          });
        }
        break;

      case 'STATUS_CONTRACT':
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
  };

  useEffect(() => {
    if (getUserStatus() === 'STATUS_REGISTER' && pathname === '/dashboard') {
      router.push('/register/info');
    }

    if (!unauthPages.includes(pathname)) {
      // if (
      //   getToken() &&
      //   ![
      //     'STATUS_NORMAL',
      //     'STATUS_CONTRACT',
      //     'STATUS_UNPAID',
      //     /* ======== SETTINGS [start] ======== */
      //     'STATUS_INFO',
      //     'STATUS_SERVICE',
      //     'STATUS_EMPLOYEE',
      //     'STATUS_TIMETABLE',
      //     'STATUS_ORDER',
      //     'STATUS_REGISTER',
      //     'STATUS_INACTIVE',
      //     /* ======== SETTINGS [end] ========== */
      //   ].includes(getUserStatus())
      // ) {
      //   router.push('/register/verification');
      // }

      handleStatusActions();
    }
  }, [pathname]);

  return reload || children;
};

export default MiddlewareStatus;
