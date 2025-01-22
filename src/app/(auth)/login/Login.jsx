'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { HiChevronRight } from 'react-icons/hi2';
import { RiSmartphoneLine, RiLockPasswordLine } from 'react-icons/ri';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { sendUserRole, setToken, setUserStatus } from '@/lib/auth';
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
    getValues,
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

  const loginHandler = () => {
    setIsLoading(true);

    callPost(apiList.login, {
      phoneNumber: getValues('phone_number'),
      password: btoa(getValues('password')),
    })
      .then((res) => {
        if (res?.status) {
          const AUTH_STATUS = [
            'STATUS_INACTIVE',
            'STATUS_NORMAL',
            'STATUS_CONTRACT',
            'STATUS_UNPAID',
          ];

          setToken(res.data.token, res.data.exp);
          sendUserRole(res.data.roleCode);
          setUserStatus(res.data.status);

          if (AUTH_STATUS.includes(res.data.status)) {
            if (res.data.roleCode === 'SUPER_ADMIN') {
              router.push('/admin/dashboard');
            } else {
              let url = '/dashboard';

              if (fromAnotherPage === 'welcome') {
                url = '/payment?type=extend';
              } else if (fromAnotherPage === 'activate_welcome') {
                url += '?from=activate_welcome';
              }

              router.push(url);
            }
          } else if (res.data.status === 'STATUS_REGISTER') {
            router.push('/register/info');
          } else {
            router.push('/register/verification');
          }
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
