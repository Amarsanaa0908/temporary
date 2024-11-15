'use client';

import { useEffect, useState } from 'react';
import Modal from 'react-minimal-modal';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, ImageUploader, InputPassword, Select } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { apiList, callGet, callPatch, callPost } from '@/axios/api';

const schema = {
  profile: Yup.object({
    profile: Yup.string().required('Профайл зурагаа оруулна уу'),
  }),
  phoneNumber: Yup.object({
    phoneNumber: Yup.string()
      .required('Утасны дугаараа оруулна уу')
      .matches(/^\d{8}$/, '8 ширхэг тоо байх ёстой'),
  }),
  email: Yup.object({
    email: Yup.string().required('И-Мэйлээ оруулна уу'),
  }),
  accountInfo: Yup.object({
    bank_code: Yup.string().required('Банкны нэрээ оруулна уу'),
    account_number: Yup.string().required('Дансны дугаараа оруулна уу'),
    account_name: Yup.string().required('Данс эзэмшигчийн нэрээ оруулна уу'),
  }),
  password: Yup.object({
    password: Yup.string()
      .required('Нууц үгээ оруулна уу')
      .min(6, 'Хамгийн багадаа 6 тэмдэгт байх ёстой')
      .matches(
        /^(?=.*[\W_])(?=.*\d)(?=.*[A-Z])[A-Za-z0-9!@#%^&*()_+{}[\]:;<>,.?/~`'"\-|=№₮¥$\\]*$/,
        'Таны нууц үг латин үсгээр, ядаж 1 том үсэг, жижиг үсэг, тоо, тусгай тэмдэгт агуулсан байх ёстой'
      ),
    rePassword: Yup.string()
      .required('Нууц үгээ давтан оруулна уу')
      .oneOf([Yup.ref('password')], 'Нууц үг таарахгүй байна'),
  }),
};

const EditProfile = ({ which, data, open, setOpen }) => {
  const { setReload, fecthUserInfo } = useMainContext();

  const [bankList, setBankList] = useState([]);

  useEffect(() => {
    if (open) {
      callGet(`${apiList.ref}filters=["parent_code","BANK"]`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const _list = items.map((item) => ({
            value: item.code,
            label: item.name,
          }));

          setBankList(_list);
        }
      });
    }
  }, [open]);

  const {
    formState: { errors },
    control,
    register,
    setValue,
    getValues,
    clearErrors,
    resetField,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema[which]),
  });

  const getTitle = () => {
    switch (which) {
      case 'profile':
        return 'Профайл зураг';
      case 'phoneNumber':
        return 'Утасны дугаар';
      case 'email':
        return 'И-Мэйл';
      case 'accountInfo':
        return 'Дансны мэдээлэл';
      case 'password':
        return 'Нууц үг';
      default:
        return '';
    }
  };

  const closeHandler = () => {
    resetField();
    clearErrors();

    setOpen(false);
  };

  const submitHandler = () => {
    setReload(true);

    if (which === 'profile') {
    } else if (which === 'email') {
      callPost(`${apiList.user}/info/email`, {
        email: getValues('email'),
      }).then((res) => {
        if (res?.status) {
          closeHandler();
          fecthUserInfo();
        }

        setReload(false);
      });
    } else if (which === 'accountInfo') {
      callPost(`${apiList.info}/payment/`, {
        bankCode: getValues('bank_code'),
        accountNumber: getValues('account_number'),
        accountName: getValues('account_name'),
      }).then((res) => {
        if (res?.status) {
          closeHandler();
          fecthUserInfo();
        }

        setReload(false);
      });
    } else if (which === 'password') {
      callPatch(`${apiList.user}/password`, {
        oldPassword: oldPassword,
        password: getValues('password'),
        passwordMatch: btoa(getValues('rePassword')),
      }).then((res) => {
        if (res?.status) {
          closeHandler();
          fecthUserInfo();
        }

        setReload(false);
      });
    }
  };

  const renderInput = () => {
    switch (which) {
      case 'profile':
        return <ImageUploader getFile={(val) => setValue('profile', val)} />;
      case 'password':
        return (
          <InputPassword
            id='password'
            alert={errors.password}
            rounded
            register={register}
          />
        );

      default:
        return (
          <input
            className={[
              'rounded_input w-full',
              errors[which]?.message ? 'alert_input' : '',
            ].join(' ')}
            value={data ? data[which] : ''}
            {...register(which)}
          />
        );
    }
  };

  const renderIfHasAccountInfo = () => {
    return (
      <>
        <FormElement
          label='Банкны нэр'
          message={errors.bank_code?.message}
        >
          <Controller
            name='bank_code'
            control={control}
            defaultValue={data.bankCode}
            render={({ field: { value, onChange } }) => (
              <Select
                options={bankList}
                value={value}
                hiddenClear
                onChange={(opt) => onChange(opt && opt.value)}
              />
            )}
          />
        </FormElement>

        <FormElement
          label='Дансны дугаар'
          message={errors.account_number?.message}
        >
          <Controller
            name='account_number'
            control={control}
            defaultValue={data.accountNumber}
            render={({ field }) => (
              <input
                className={[
                  'rounded_input w-full',
                  errors.account_number?.message ? 'alert_input' : '',
                ].join(' ')}
                {...field}
              />
            )}
          />
        </FormElement>

        <FormElement
          label='Данс эзэмшигчийн нэр'
          message={errors.account_name?.message}
        >
          <Controller
            name='account_name'
            control={control}
            defaultValue={data.accountName}
            render={({ field }) => (
              <input
                className={[
                  'rounded_input w-full',
                  errors.account_name?.message ? 'alert_input' : '',
                ].join(' ')}
                {...field}
              />
            )}
          />
        </FormElement>
      </>
    );
  };

  return (
    <Modal
      className='overflow-visible'
      title={`${getTitle()} солих`}
      width={which === 'profile' ? 600 : 400}
      open={open}
      onClose={closeHandler}
    >
      <form
        className='flex flex-col gap-3'
        onSubmit={handleSubmit(submitHandler)}
      >
        {which === 'accountInfo' ? (
          renderIfHasAccountInfo()
        ) : (
          <FormElement
            label={which === 'password' && 'Нууц үг'}
            message={errors[which]?.message}
            hideAsterisk={which !== 'password'}
            shownInputAsterrisk={which !== 'password'}
          >
            {renderInput()}
          </FormElement>
        )}

        {which === 'password' && (
          <FormElement
            label='Нууц үг давтах'
            message={errors.rePassword?.message}
          >
            <InputPassword
              id='rePassword'
              alert={errors.rePassword}
              rounded
              register={register}
            />
          </FormElement>
        )}

        <div className='flex gap-3 mt-1'>
          <button
            className='normal_btn w-full'
            type='button'
            onClick={closeHandler}
          >
            Болих
          </button>

          <button
            className='w-full'
            type='submit'
          >
            Солих
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditProfile;
