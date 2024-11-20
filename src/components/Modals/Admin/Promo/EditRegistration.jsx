'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useMainContext } from '@/context/MainContext';
import { FormElement, Modal } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const schema = Yup.object({
  firstname: Yup.string().required('Овогоо оруулна уу'),
  lastname: Yup.string().required('Нэрээ оруулна уу'),
  phone: Yup.string().required('Утасны дугаараа оруулна уу'),
  code: Yup.string().required('Промо кодоо оруулна уу'),
});

const EditRegistration = ({ type, data, open, setOpen }) => {
  const { setReload } = useMainContext();

  const {
    formState: { errors },
    register,
    getValues,
    setValue,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    setValue('firstname', data?.firstname);
    setValue('lastname', data?.lastname);
    setValue('phone', data?.phone);
    setValue('code', data?.promoCode);
  }, [data]);

  const onClose = () => {
    setOpen(false);
    reset();
  };

  const saveHandler = () => {
    setReload(true);

    let DATA = getValues();

    if (data?.id) {
      DATA = { id: data.id, ...getValues() };
    }

    callPost(`${apiList.promo}/`, DATA).then((res) => {
      if (res?.status) {
        onClose();
      }

      setReload(false);
    });
  };

  return (
    <Modal
      title={`Промо код ${type}`}
      open={open}
      enableForm
      onOK={handleSubmit(saveHandler)}
      onClose={onClose}
    >
      <FormElement
        label='Овог'
        message={errors.lastname?.message}
      >
        <input
          id='lastname'
          className={['w-full', errors.lastname ? 'alert_input' : ''].join(' ')}
          {...register('lastname')}
        />
      </FormElement>

      <FormElement
        label='Нэр'
        message={errors.firstname?.message}
      >
        <input
          id='firstname'
          className={['w-full', errors.firstname ? 'alert_input' : ''].join(
            ' '
          )}
          {...register('firstname')}
        />
      </FormElement>

      <FormElement
        label='Утасны дугаар'
        message={errors.phone?.message}
      >
        <input
          id='phone'
          className={['w-full', errors.phone ? 'alert_input' : ''].join(' ')}
          {...register('phone')}
        />
      </FormElement>

      <FormElement
        label='Промо код'
        message={errors.code?.message}
      >
        <input
          id='code'
          className={['w-full', errors.code ? 'alert_input' : ''].join(' ')}
          {...register('code')}
        />
      </FormElement>
    </Modal>
  );
};

export default EditRegistration;
