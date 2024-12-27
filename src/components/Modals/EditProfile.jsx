import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, InputPassword, Modal, PhotoUploader, Select } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { apiList, callPatch, callPost } from '@/axios/api';

const schema = {
  profile: Yup.object({
    profile: Yup.string().required('Профайл зурагаа оруулна уу'),
  }),
  phoneNumber: Yup.object({
    confirm_code: Yup.string()
      .required('Баталгаажуулах кодоо оруулна уу')
      .matches(/^\d{6}$/, '6 ширхэг тоо байх ёстой'),
    new_phone_number: Yup.string()
      .required('Шинэ утасны дугаараа оруулна уу')
      .matches(/^\d{8}$/, '8 ширхэг тоо байх ёстой'),
  }),
  email: Yup.object({
    email: Yup.string().required('И-Мэйлээ оруулна уу'),
  }),
  password: Yup.object({
    old_password: Yup.string()
      .required('Нууц үгээ оруулна уу')
      .min(6, 'Хамгийн багадаа 6 тэмдэгт байх ёстой')
      .matches(
        /^(?=.*[\W_])(?=.*\d)(?=.*[A-Z])[A-Za-z0-9!@#%^&*()_+{}[\]:;<>,.?/~`'"\-|=№₮¥$\\]*$/,
        'Таны нууц үг латин үсгээр, ядаж 1 том үсэг, жижиг үсэг, тоо, тусгай тэмдэгт агуулсан байх ёстой'
      ),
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

const EditProfile = ({
  which,
  data,
  open,
  showCofirmNew,
  setNewPhoneNumber,
  setOpen,
}) => {
  const { setReload, fecthUserInfo } = useMainContext();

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

  const getConfirmCode = () => {
    callPost('/phone/change').then((res) => {
      if (res?.status) {
      }
    });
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
    } else if (which === 'phoneNumber') {
      setReload(false);

      const DATA = {
        code: getValues('confirm_code'),
        newPhoneNumber: getValues('new_phone_number'),
      };

      callPost('/phone/change/confirm', DATA).then((res) => {
        if (res?.status) {
          closeHandler();
          fecthUserInfo();

          showCofirmNew();
        }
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
    } else if (which === 'password') {
      callPatch(`${apiList.user}/password`, {
        oldPassword: btoa(getValues('old_password')),
        password: btoa(getValues('password')),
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

  const renderPhoneNumber = () => {
    return (
      <>
        <FormElement
          label='Бүртгэлтэй дугаар'
          hideAsterisk
        >
          <div className='w-full flex flex-col items-end'>
            <p className='w-full bg-gray-400/20 text-sm rounded-lg p-2'>
              {data?.phoneNumber}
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
      {which === 'password' && (
        <div>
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
          <button className='text_btn'>Баталгаажуулах код авах</button>
        </div>
      )}

      {which === 'phoneNumber' ? (
        renderPhoneNumber()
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
