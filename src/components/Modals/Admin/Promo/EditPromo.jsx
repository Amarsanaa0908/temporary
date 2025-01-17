'use client';

import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import {
  nameCyrillicRegex,
  nameUppercaseRegex,
  onlyNumberRegex,
} from '@/lib/regex';
import { DatePicker, FormElement, Modal } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const schema = Yup.object({
  firstname: Yup.string()
    .required('Овогоо оруулна уу')
    .matches(nameCyrillicRegex.regex, nameCyrillicRegex.msg)
    .matches(nameUppercaseRegex.regex, nameUppercaseRegex.msg),
  lastname: Yup.string()
    .required('Нэрээ оруулна уу')
    .matches(nameCyrillicRegex.regex, nameCyrillicRegex.msg)
    .matches(nameUppercaseRegex.regex, nameUppercaseRegex.msg),
  phone: Yup.string()
    .required('Утасны дугаараа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  endDate: Yup.string().required('Дуусах огноогоо оруулна уу'),
  promoCode: Yup.string().required('Промо кодоо оруулна уу'),
});

const EditPromo = ({ open, data, setIsLoading, setOpen }) => {
  const {
    formState: { errors },
    control,
    reset,
    watch,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (open) {
      reset(data);
    } else {
      reset({});
    }
  }, [open, data]);

  const onClose = () => {
    reset({});
    setOpen(false);
  };

  const saveOnSubmit = (values) => {
    setIsLoading(true);

    let DATA = {
      ...values,
      name: values.promoCode,
      startDate: moment(values.startDate).format(dateFormats.WITHOUT_TIME),
      endDate: moment(values.endDate).format(dateFormats.WITHOUT_TIME),
    };

    callPost(`${apiList.admin}/promo`, DATA).then((res) => {
      if (res?.status) {
        onClose();
      }

      setIsLoading(false);
    });
  };

  return (
    <Modal
      title='Промо код засах'
      open={open}
      scrolling
      onClose={onClose}
    >
      <form
        className='flex flex-col gap-3'
        onSubmit={handleSubmit(saveOnSubmit)}
      >
        <FormElement
          label='Овог'
          message={errors.lastname?.message}
        >
          <Controller
            name='lastname'
            control={control}
            defaultValue={watch('lastname') ?? ''}
            render={({ field }) => (
              <input
                className={[
                  'w-full',
                  errors.lastname ? 'alert_input' : '',
                ].join(' ')}
                {...field}
              />
            )}
          />
        </FormElement>

        <FormElement
          label='Нэр'
          message={errors.firstname?.message}
        >
          <Controller
            name='firstname'
            control={control}
            defaultValue={watch('firstname') ?? ''}
            render={({ field }) => (
              <input
                className={[
                  'w-full',
                  errors.firstname ? 'alert_input' : '',
                ].join(' ')}
                {...field}
              />
            )}
          />
        </FormElement>

        <FormElement
          label='Утасны дугаар'
          message={errors.phone?.message}
        >
          <Controller
            name='phone'
            control={control}
            defaultValue={watch('phone') ?? ''}
            render={({ field }) => (
              <input
                className={[
                  'no_arrow w-full',
                  errors.phone ? 'alert_input' : '',
                ].join(' ')}
                type='number'
                {...field}
              />
            )}
          />
        </FormElement>

        <FormElement
          label='Промо код/-ын нэр/'
          message={errors.promoCode?.message}
        >
          <Controller
            name='promoCode'
            control={control}
            defaultValue={watch('promoCode') ?? ''}
            render={({ field: { onChange, value } }) => {
              const handleChange = (e) => {
                const { value } = e.target;
                const uppercase = String(value).toUpperCase();

                onChange(uppercase);
              };

              return (
                <input
                  className={['w-full', errors.codes ? 'alert_input' : ''].join(
                    ' '
                  )}
                  value={value}
                  onChange={handleChange}
                />
              );
            }}
          />
        </FormElement>

        <FormElement
          label='Дуусах огноо'
          message={errors.endDate?.message}
        >
          <Controller
            name='endDate'
            control={control}
            defaultValue={watch('endDate')}
            render={({ field: { onChange, value } }) => (
              <DatePicker
                value={value ? new Date(value) : null}
                alert={errors.endDate}
                onChange={onChange}
                disableBeforeDays
                shownCleaner
              />
            )}
          />
        </FormElement>

        <div className='flex gap-4 mt-2'>
          <button
            className='normal_btn w-full'
            type='button'
            onClick={onClose}
          >
            Болих
          </button>

          <button
            className='w-full'
            type='submit'
          >
            Хадгалах
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditPromo;
