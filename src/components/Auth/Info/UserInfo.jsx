'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiArrowLeft } from 'react-icons/fi';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import {
  emailRegex,
  nameCyrillicRegex,
  nameUppercaseRegex,
  registerRegex,
} from '@/lib/regex';
import { FormElement, Select } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { apiList, callGet, callPost } from '@/axios/api';
import BaseLayout from '@/layouts/BaseLayout';
import { sendUserRole } from '@/lib/auth';
import { USER_ROLES } from '@/lib/constants';

const schema = Yup.object({
  firstName: Yup.string()
    .required('Овогоо оруулна уу')
    .matches(nameCyrillicRegex.regex, nameCyrillicRegex.msg)
    .matches(nameUppercaseRegex.regex, nameUppercaseRegex.msg),
  lastName: Yup.string()
    .required('Нэрээ оруулна уу')
    .matches(nameCyrillicRegex.regex, nameCyrillicRegex.msg)
    .matches(nameUppercaseRegex.regex, nameUppercaseRegex.msg),
  registerNo: Yup.string()
    .required('Регистрийн дугаараа оруулна уу')
    .matches(registerRegex.regex, registerRegex.msg),
  email: Yup.string()
    .required('И-Мэйлээ оруулна уу')
    .matches(emailRegex.regex, emailRegex.msg),
  serviceType: Yup.string().required('Үйл ажиллагааны төрөлөө сонгоно уу'),
});

const UserInfo = ({ changeStep }) => {
  const router = useRouter();
  const { fetchUserStatus } = useMainContext();

  const [isLoading, setIsLoading] = useState(false);
  const [workTypes, setWorkTypes] = useState([]);

  const {
    formState: { errors },
    control,
    watch,
    getValues,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    callGet(
      `${apiList.ref}filters=[["parentCode","IN",["SERVICE_CATEGORY","CEO_CATEGORY"]]]`
    ).then((res) => {
      if (res?.items?.length > 0) {
        const { items } = res;

        const _options = items.map((item) => ({
          value: item.code,
          label: item.name,
        }));

        setWorkTypes(_options);
      }
    });
  }, []);

  const continueOnClick = () => {
    setIsLoading(true);

    callPost(`${apiList.user}/info`, {
      ...getValues(),
      hasBranch: false,
    }).then((res) => {
      if (res.status) {
        router.replace('/register/verification');
        fetchUserStatus();

        sendUserRole(USER_ROLES.organization);
      } else {
        setIsLoading(false);
      }
    });
  };

  return (
    <BaseLayout shownBackground>
      <div className='w-full h-full grid place-content-center'>
        <div className='relative sm:w-[400px] bg-white rounded-3xl shadow p-4.5 mx-4'>
          <h3 className='w-full flex justify-center items-center gap-4 mb-4.5'>
            <button
              className='normal_btn sm:absolute sm:left-4.5 grid place-content-center p-2'
              onClick={() => changeStep(1)}
            >
              <FiArrowLeft color='var(--primary-color)' />
            </button>
            Хувийн мэдээлэл
          </h3>

          <form
            className='flex flex-col gap-2'
            onSubmit={handleSubmit(continueOnClick)}
          >
            <FormElement
              label='Овог'
              message={errors.lastName?.message}
            >
              <Controller
                name='lastName'
                control={control}
                render={({ field }) => (
                  <input
                    className={[
                      'w-full',
                      errors.lastName?.message ? 'alert_input' : '',
                    ].join(' ')}
                    {...field}
                  />
                )}
              />
            </FormElement>

            <FormElement
              label='Нэр'
              message={errors.firstName?.message}
            >
              <Controller
                name='firstName'
                control={control}
                render={({ field }) => (
                  <input
                    className={[
                      'w-full',
                      errors.firstName?.message ? 'alert_input' : '',
                    ].join(' ')}
                    {...field}
                  />
                )}
              />
            </FormElement>

            <FormElement
              label='Регистрийн дугаар'
              message={errors.registerNo?.message}
            >
              <Controller
                name='registerNo'
                control={control}
                render={({ field }) => (
                  <input
                    className={[
                      'w-full',
                      errors.registerNo?.message ? 'alert_input' : '',
                    ].join(' ')}
                    {...field}
                  />
                )}
              />
            </FormElement>

            <FormElement
              label='И-Мэйл'
              message={errors.email?.message}
            >
              <Controller
                name='email'
                control={control}
                render={({ field }) => (
                  <input
                    className={[
                      'w-full',
                      errors.email?.message ? 'alert_input' : '',
                    ].join(' ')}
                    {...field}
                  />
                )}
              />
            </FormElement>

            <FormElement
              label='Үйл ажиллагааны төрөл'
              message={errors.serviceType?.message}
            >
              <Controller
                name='serviceType'
                control={control}
                defaultValue={watch('serviceType')}
                render={({ field: { value, onChange } }) => (
                  <span className='w-full'>
                    <Select
                      options={workTypes}
                      value={value}
                      alert={errors.serviceType}
                      onChange={(sel) => onChange(sel && sel.value)}
                    />
                  </span>
                )}
              />
            </FormElement>

            <button
              className='w-full rounded-full mt-6'
              type='submit'
              disabled={isLoading}
            >
              {isLoading ? (
                <span className='load_spinner w-4' />
              ) : (
                'Үргэлжлүүлэх'
              )}
            </button>
          </form>
        </div>
      </div>
    </BaseLayout>
  );
};

export default UserInfo;
