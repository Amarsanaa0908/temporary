'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, InputPassword, Modal, PhotoUploader, Select } from '@/ui';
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
    re_password: Yup.string()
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
      const formData = new FormData();
      formData.append('profile', getValues('profile'));

      callPatch(`${apiList.user}/info`, formData).then((res) => {
        if (res.status) {
          closeHandler();
          fecthUserInfo();
        }

        setReload(false);
      });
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
        passwordMatch: btoa(getValues('re_password')),
      }).then((res) => {
        if (res?.status) {
          closeHandler();
          fecthUserInfo();
        }

        setReload(false);
      });
    }
  };

  const renderInput = (field) => {
    switch (which) {
      case 'profile':
        return (
          <PhotoUploader
            className='w-20'
            initial={data?.profileImage}
            center
            rounded
            getUploadedIMG={(val) => setValue('profile', val)}
          />
        );
      case 'password':
        return (
          <InputPassword
            id='password'
            alert={errors.password}
            {...field}
          />
        );

      default:
        return (
          <input
            className={[
              'w-full',
              errors[which]?.message ? 'alert_input' : '',
            ].join(' ')}
            {...field}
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
                onChange={(sel) => onChange(sel && sel.value)}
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
                  'w-full',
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
                  'w-full',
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
      title={`${getTitle()} солих`}
      width={which === 'profile' ? 600 : 400}
      open={open}
      okText='Солих'
      enableForm
      onOK={handleSubmit(submitHandler)}
      onCancel={closeHandler}
      onClose={closeHandler}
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
          <Controller
            name={which}
            control={control}
            defaultValue={data && data[which]}
            render={({ field }) => renderInput(field)}
          />
        </FormElement>
      )}

      {which === 'password' && (
        <FormElement
          label='Нууц үг давтах'
          message={errors.re_password?.message}
        >
          <Controller
            name='re_password'
            control={control}
            defaultValue={data && data[which]}
            render={({ field }) => (
              <InputPassword
                id='re_password'
                alert={errors.re_password}
                {...field}
              />
            )}
          />
        </FormElement>
      )}
    </Modal>
  );
};

export default EditProfile;
