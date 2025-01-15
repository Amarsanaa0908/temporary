'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { BackedIcon } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { LockIcon } from '@/utils/icons';
import { getUserRole, getUserStatus } from './auth';
import { checkAuthPage, unauthPages } from './helper';

const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE;

const MiddlewareStatus = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();

  const { reload, setReload } = useMainContext();
  const { showAlert, hideAlert } = useAlert();

  useEffect(() => {
    setReload(true);

    if (!checkAuthPage()) {
      window.location.replace('/login');
    }

    checkAuthPage() && setReload(false);
  }, []);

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

      if (getUserStatus() === 'STATUS_FIRST_LOGIN') {
        showAlert({
          title: 'Timex.mn-д тавтай морилно уу',
          content:
            'Салбартай байгууллагын эрхээр нэгдсэн мэдээлэл хүлээн авахын тулд бүртгэсэн салбар тус бүр Timex Business багц идэвхжүүлэх шаардлагатайг анхаарна уу!',
          yesText: 'Ойлголоо',
          hiddenNoButton: true,
          onYes: hideAlert,
        });
      }

      if (
        getUserStatus() === 'STATUS_UNPAID' &&
        getUserRole() !== 'COMPANY_ADMIN'
      ) {
        if (pathname !== '/payment' && pathname !== '/profile') {
          showAlert({
            icon: (
              <BackedIcon>
                <LockIcon />
              </BackedIcon>
            ),
            title: 'Төлөлт хийгдээгүй байна',
            content:
              getUserRole() === 'BRANCH_ADMIN'
                ? 'Салбартай байгууллагын эрхээр нэгдсэн мэдээлэл хүлээн авахын тулд бүртгэсэн салбар тус бүр Timex Business багц идэвхжүүлэх шаардлагатайг анхаарна уу!'
                : 'Та төлбөр төлөлтөө хийснээр хяналтын самбар болон захиалгын дэлгэцээ удирдаж, захиалга хүлээн авах боломжтой.',
            yesText: 'Ойлголоо',
            borderColor: 'red',
            hiddenNoButton: true,
            onYes: () => {
              setReload(true);
              hideAlert();

              window.location.replace('/payment?type=buy');
            },
          });
        }
      }

      if (getUserStatus() === 'STATUS_CONTRACT') {
        showAlert({
          icon: (
            <BackedIcon>
              <LockIcon />
            </BackedIcon>
          ),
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
          borderColor: 'red',
          onYes: () => {
            router.push('/dashboard');
            hideAlert();
          },
        });
      }
    }
  }, [router, pathname]);

  return reload || children;
};

export default MiddlewareStatus;
