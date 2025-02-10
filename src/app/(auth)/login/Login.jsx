'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { HiChevronRight } from 'react-icons/hi2';
import { RiSmartphoneLine, RiLockPasswordLine } from 'react-icons/ri';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { USER_ROLES, USER_STATUS } from '@/lib/constants';
import { sendUserRole, setToken } from '@/lib/auth';
import { onlyNumberRegex, passwordRegex } from '@/lib/regex';
import { FormElement, InputPassword, InputPrefix } from '@/ui';
import { apiList, callGet, callPost } from '@/axios/api';
import AuthLoyout from '@/layouts/AuthLoyout';

const schema = Yup.object({
  phone_number: Yup.string()
    .required('Утасны дугаараа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  password: Yup.string()
    .required('Нууц үгээ оруулна уу')
    .min(6, 'Хамгийн багадаа 6 тэмдэгт байх ёстой')
    .matches(passwordRegex.regex, passwordRegex.msg),
});

const Login = ({ title }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fromAnotherPage = searchParams.get('from');

  const [banners, setBanners] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const {
    formState: { errors },
    register,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    callGet('/ref/login').then((res) => {
      if (res?.items?.length > 0) {
        const { items } = res;

        const _banners = items
          .sort((a, b) => a.category.localeCompare(b.category))
          .map((item) => item.imagePath);

        setBanners(_banners);
      }
    });
  }, []);

  const handleFromLogin = (token, userRole, userStatus) => {
    console.log('handleFromLogin', token, userRole, userStatus);

    if (token) {
      let url = '/dashboard';

      if (fromAnotherPage === 'welcome') {
        url = '/payment?type=extend';
      } else if (fromAnotherPage === 'activate_welcome') {
        url += '?from=activate_welcome';
      }

      if (userRole === USER_ROLES.super) {
        router.push('/admin/dashboard');
      } else {
        switch (userStatus) {
          case USER_STATUS.register:
            router.push('/register/info');
            break;

          case USER_STATUS.file:
          case USER_STATUS.fileCheck:
            router.push('/register/verification');
            break;

          case USER_STATUS.info:
          case USER_STATUS.service:
          case USER_STATUS.employee:
          case USER_STATUS.timetable:
          case USER_STATUS.order:
            router.push('/settings');
            break;

          default:
            router.push(url);
        }
      }
    }
  };

  const loginHandler = (values) => {
    setIsLoading(true);

    callPost(apiList.login, {
      phoneNumber: values.phone_number,
      password: btoa(values.password),
    })
      .then((res) => {
        if (res?.status) {
          const { token } = res.data;
          const { roleCode: userRole } = res.data;
          const { status: userStatus } = res.data;

          setToken(res.data.token, res.data.exp);
          sendUserRole(userRole);

          handleFromLogin(token, userRole, userStatus);
        } else {
          setIsLoading(false);
        }
      })
      .catch(() => setIsLoading(false));
  };

  return (
    <AuthLoyout
      title={title}
      banners={banners}
    >
      <form onSubmit={handleSubmit(loginHandler)}>
        <div className='flex flex-col gap-2'>
          <FormElement
            label='Утасны дугаар'
            message={errors.phone_number?.message}
            rounded
          >
            <InputPrefix
              id='phone_number'
              before={<RiSmartphoneLine color='gray' />}
              alert={errors.phone_number}
              rounded
              register={register}
            />
          </FormElement>

          <FormElement
            label='Нууц үг'
            message={errors.password?.message}
            rounded
          >
            <InputPassword
              id='password'
              before={<RiLockPasswordLine color='gray' />}
              alert={errors.password}
              rounded
              register={register}
            />
          </FormElement>
        </div>

        <div className='flex justify-between text-sm mt-2'>
          <Link href='/reset-password'>Нууц үгээ сэргээх үү?</Link>

          <Link
            className='flex items-center text-primary hover:opacity-60'
            href='/register'
          >
            Бүртгүүлэх <HiChevronRight className='mt-[3.2px]' />
          </Link>
        </div>

        <button
          className='w-full rounded-full mt-4.5'
          type='submit'
          disabled={isLoading}
        >
          {isLoading ? <span className='load_spinner w-4' /> : 'Нэвтрэх'}
        </button>
      </form>
    </AuthLoyout>
  );
};

export default Login;
