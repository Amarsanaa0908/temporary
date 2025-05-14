'use client';

// import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { emailRegex, onlyNumberRegex, passwordRegex } from '@/lib/regex';
import { getIfEmpty } from '@/lib/helper';
import { FormElement, InputPassword, Modal, PhotoUploader } from '@/ui';
import { apiList, callPatch, callPost } from '@/axios/api';
import { useMainContext } from '@/context/MainContext';

const schema = {
  // profile: Yup.object({
  //   profile: Yup.string().required('Профайл зургаа оруулна уу'),
  // }),
  phoneNumber: Yup.object({
    confirm_code: Yup.string()
      .required('Баталгаажуулах кодоо оруулна уу')
      .matches(onlyNumberRegex(6).regex, onlyNumberRegex(6).msg),
    new_phone_number: Yup.string()
      .required('Шинэ утасны дугаараа оруулна уу')
      .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  }),
  new_email: Yup.object({
    new_email: Yup.string()
      .required('И-Мэйлээ оруулна уу')
      .matches(emailRegex.regex, emailRegex.msg),
  }),
  password: Yup.object({
    old_password: Yup.string()
      .required('Нууц үгээ оруулна уу')
      .min(6, 'Хамгийн багадаа 6 тэмдэгт байх ёстой')
      .matches(passwordRegex.regex, passwordRegex.msg),
    password: Yup.string()
      .required('Нууц үгээ оруулна уу')
      .min(6, 'Хамгийн багадаа 6 тэмдэгт байх ёстой')
      .matches(passwordRegex.regex, passwordRegex.msg),
    re_password: Yup.string()
      .required('Нууц үгээ давтан оруулна уу')
      .oneOf([Yup.ref('password')], 'Нууц үг таарахгүй байна'),
  }),
};

const EditProfile = ({
  which,
  data,
  open,
  showCofirmNew,
  setNewPhoneNumber,
  setOpen,
}) => {
  const { fecthUserInfo } = useMainContext();

  // const [isLoading, setIsLoading] = useState(false);

  const {
    formState: { errors },
    control,
    // setValue,
    getValues,
    clearErrors,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema[which]),
  });

  const getTitle = () => {
    switch (which) {
      // case 'profile':
      //   return 'Профайл зураг';
      case 'phoneNumber':
        return 'Утасны дугаар';
      case 'new_email':
        return 'И-Мэйл';
      case 'accountInfo':
        return 'Дансны мэдээлэл';
      case 'password':
        return 'Нууц үг';
      default:
        return '';
    }
  };

  const getConfirmCode = () => {
    callPost('/phone/change').then((res) => {
      if (res?.status) {
      }
    });
  };

  const closeHandler = () => {
    reset({});
    clearErrors();

    setOpen(false);
  };

  const submitHandler = async () => {
    // if (which === 'profile') {
    //   setIsLoading(true);

    //   const formData = new FormData();
    //   formData.append('profile', getValues('profile'));

    //   await callPatch(`${apiList.user}/info`, formData)
    //     .then((res) => {
    //       if (res.status) {
    //         closeHandler();
    //       }
    //     })
    //     .finally(() => setIsLoading(false));
    // } else

    if (which === 'phoneNumber') {
      const DATA = {
        code: getValues('confirm_code'),
        newPhoneNumber: getValues('new_phone_number'),
      };

      await callPost('/phone/change/confirm', DATA).then((res) => {
        if (res?.status) {
          closeHandler();
          showCofirmNew();
        }
      });
    } else if (which === 'new_email') {
      await callPost(`${apiList.user}/info/email`, {
        email: getValues('new_email'),
      }).then((res) => {
        if (res?.status) {
          closeHandler();
        }
      });
    } else if (which === 'password') {
      await callPatch(`${apiList.user}/password`, {
        oldPassword: btoa(getValues('old_password')),
        password: btoa(getValues('password')),
        passwordMatch: btoa(getValues('re_password')),
      }).then((res) => {
        if (res?.status) {
          closeHandler();
        }
      });
    }

    fecthUserInfo();
  };

  const renderPhoneNumber = () => {
    return (
      <>
        <FormElement
          label='Бүртгэлтэй дугаар'
          hideAsterisk
        >
          <div className='w-full flex flex-col items-end'>
            <p className='w-full bg-gray-400/20 text-sm rounded-lg p-2'>
              {getIfEmpty(data?.phoneNumber)}
            </p>

            <button
              className='text_btn click_effect text-sm'
              type='button'
              onClick={getConfirmCode}
            >
              Баталгаажуулах код авах
            </button>
          </div>
        </FormElement>

        <FormElement
          label='Баталгаажуулах код'
          message={errors.confirm_code?.message}
        >
          <Controller
            name='confirm_code'
            control={control}
            render={({ field }) => (
              <input
                className={[
                  'w-full',
                  errors.confirm_code?.message ? 'alert_input' : '',
                ].join(' ')}
                {...field}
              />
            )}
          />
        </FormElement>

        <FormElement
          label='Шинэ утасны дугаар'
          message={errors.new_phone_number?.message}
        >
          <Controller
            name='new_phone_number'
            control={control}
            render={({ field: { onChange, value } }) => (
              <input
                className={[
                  'w-full',
                  errors.new_phone_number?.message ? 'alert_input' : '',
                ].join(' ')}
                value={value}
                onChange={(e) => {
                  setNewPhoneNumber(e.target.value);
                  onChange(e);
                }}
              />
            )}
          />
        </FormElement>
      </>
    );
  };

  const renderInput = (field) => {
    switch (which) {
      // case 'profile':
      //   return (
      //     <PhotoUploader
      //       className='w-20'
      //       initial={data?.profileImage}
      //       center
      //       avatar
      //       getUploadedIMG={(val) => setValue('profile', val)}
      //     />
      //   );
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

  return (
    <Modal
      width={which === 'profile' ? 600 : 400}
      title={`${getTitle()} солих`}
      open={open}
      okText='Солих'
      // isLoading={isLoading}
      enableForm
      onOK={handleSubmit(submitHandler)}
      onCancel={closeHandler}
      onClose={closeHandler}
    >
      {which === 'password' && (
        <FormElement
          label='Хуучин нууц үг давтах'
          message={errors.old_password?.message}
        >
          <Controller
            name='old_password'
            control={control}
            defaultValue={data && data[which]}
            render={({ field }) => (
              <InputPassword
                id='old_password'
                alert={errors.old_password}
                {...field}
              />
            )}
          />
        </FormElement>
      )}

      {which === 'new_email' && (
        <div className='flex flex-col sm:flex-row sm:gap-1 text-sm'>
          <p>Хуучин И-Мэйл:</p>
          <b>{getIfEmpty(data?.email)}</b>
        </div>
      )}

      {which === 'phoneNumber' ? (
        renderPhoneNumber()
      ) : (
        <FormElement
          label={{ password: 'Нууц үг', new_email: 'Шинэ И-Мэйл' }[which] || ''}
          message={errors[which]?.message}
          hideAsterisk={!['password', 'new_email'].includes(which)}
          shownInputAsterrisk={!['password', 'new_email'].includes(which)}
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
