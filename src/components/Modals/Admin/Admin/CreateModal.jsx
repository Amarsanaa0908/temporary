'use client';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, Modal } from '@/ui';
import { apiList, callPost } from '@/axios/api';
import { useMainContext } from '@/context/MainContext';

const schema = Yup.object({
  firstName: Yup.string().required('Нэрээ оруулна уу'),
  lastName: Yup.string().required('Овогоо оруулна уу'),
  username: Yup.string()
    .required('Утасны дугаараа оруулна уу')
    .matches(/^\d{8}$/, '8 ширхэг тоо байх ёстой'),
});

const CreateModal = ({ open, setOpen }) => {
  const { setReload } = useMainContext();

  const {
    formState: { errors },
    register,
    getValues,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onClose = () => {
    setOpen(false);
    reset();
  };

  const saveOnSubmit = () => {
    setReload(true);

    callPost(`${apiList.sadmin}/`, { ...getValues() }).then((res) => {
      if (res?.status) {
        onClose();
      }

      setReload(false);
    });
  };

  return (
    <Modal
      title='Админ нэмэх'
      open={open}
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <FormElement
        label='Овог'
        message={errors.lastName?.message}
      >
        <input
          className={[
            'rounded_input w-full',
            errors.lastName ? 'alert_input' : '',
          ].join(' ')}
          {...register('lastName')}
        />
      </FormElement>

      <FormElement
        label='Нэр'
        message={errors.firstName?.message}
      >
        <input
          className={[
            'rounded_input w-full',
            errors.firstName ? 'alert_input' : '',
          ].join(' ')}
          {...register('firstName')}
        />
      </FormElement>

      <FormElement
        label='Утасны дугаар'
        message={errors.username?.message}
      >
        <input
          className={[
            'rounded_input w-full',
            errors.username ? 'alert_input' : '',
          ].join(' ')}
          {...register('username')}
        />
      </FormElement>
    </Modal>
  );
};

export default CreateModal;
