'use client';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import {
  nameCyrillicRegex,
  nameUppercaseRegex,
  onlyNumberRegex,
} from '@/lib/regex';
import { FormElement, Modal } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const schema = Yup.object({
  firstName: Yup.string()
    .required('Овогоо оруулна уу')
    .matches(nameCyrillicRegex.regex, nameCyrillicRegex.msg)
    .matches(nameUppercaseRegex.regex, nameUppercaseRegex.msg),
  lastName: Yup.string()
    .required('Нэрээ оруулна уу')
    .matches(nameCyrillicRegex.regex, nameCyrillicRegex.msg)
    .matches(nameUppercaseRegex.regex, nameUppercaseRegex.msg),
  username: Yup.string()
    .required('Утасны дугаараа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
});

const CreateModal = ({ open, setIsLoading, setOpen }) => {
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
    setIsLoading(true);

    callPost(`${apiList.sadmin}/`, { ...getValues() }).then((res) => {
      if (res?.status) {
        onClose();
      }

      setIsLoading(false);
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
          className={['w-full', errors.lastName ? 'alert_input' : ''].join(' ')}
          {...register('lastName')}
        />
      </FormElement>

      <FormElement
        label='Нэр'
        message={errors.firstName?.message}
      >
        <input
          className={['w-full', errors.firstName ? 'alert_input' : ''].join(
            ' '
          )}
          {...register('firstName')}
        />
      </FormElement>

      <FormElement
        label='Утасны дугаар'
        message={errors.username?.message}
      >
        <input
          className={['w-full', errors.username ? 'alert_input' : ''].join(' ')}
          {...register('username')}
        />
      </FormElement>
    </Modal>
  );
};

export default CreateModal;
