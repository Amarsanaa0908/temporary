'use client';

import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { USER_STATUS } from '@/lib/constants';
import { DatePicker, FormElement, Modal } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const schema = Yup.object({
  date: Yup.lazy((value) =>
    Array.isArray(value)
      ? Yup.array()
          .required('Суралцсан огноогоо оруулна уу')
          .min(2, 'Суралцсан огноогоо бүрэн оруулна уу')
      : Yup.string().required('Суралцсан огноогоо оруулна уу')
  ),
  level: Yup.string().required('Боловсролын зэргээ сонгоно уу'),
  country: Yup.string().required('Суралцсан улсаа оруулна уу'),
  name: Yup.string().required('Сургуулиа оруулна уу'),
  field: Yup.string().required('Мэргэжилээ оруулна уу'),
});

const EducationAction = ({ open, data, setOpen, setData, setIsLoading }) => {
  const {
    formState: { errors },
    control,
    watch,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    reset({});

    if (data) {
      reset(data);
    } else {
      reset({});
    }
  }, [data]);

  const onClose = () => {
    setOpen(false);

    setData();
    reset({});
  };

  const saveOnSubmit = (values) => {
    setIsLoading(true);

    const DATA = {
      ...values,
      startDate: moment(values.date[0]).format('YYYY-MM-DD HH:mm'),
      endDate: moment(values.date[1]).format('YYYY-MM-DD HH:mm'),
    };

    callPost(`${apiList.ceo}/education`, DATA)
      .then((res) => {
        if (res?.status) {
          if (!values?.id) {
            localStorage.setItem('CEO_STATUS', USER_STATUS.service);
            window.location.reload();
          } else {
            onClose();
          }
        }
      })
      .finally(() => setIsLoading(false));
  };

  return (
    <Modal
      title={`Боловсрол ${data?.id ? 'засах' : 'нэмэх'}`}
      open={open}
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <FormElement
        label='Суралцсан огноо'
        message={errors.date?.message}
      >
        <Controller
          name='date'
          control={control}
          defaultValue={watch('date') ?? ''}
          render={({ field: { onChange, value } }) => {
            const _value =
              value?.length > 0 ? value.map((item) => new Date(item)) : [];

            return (
              <DatePicker
                value={_value}
                alert={errors.date}
                onlyMonthPicker
                range
                onChange={(val) =>
                  onChange(
                    val.map((item) => moment(new Date(item)).format('YYYY-MM'))
                  )
                }
              />
            );
          }}
        />
      </FormElement>

      <FormElement
        label='Боловсролын зэрэг'
        message={errors.level?.message}
      >
        <Controller
          name='level'
          control={control}
          defaultValue={watch('level') ?? ''}
          render={({ field }) => (
            <input
              className={['w-full', errors.level ? 'alert_input' : ''].join(
                ' '
              )}
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Сургууль'
        message={errors.name?.message}
      >
        <Controller
          name='name'
          control={control}
          defaultValue={watch('name') ?? ''}
          render={({ field }) => (
            <input
              className={['w-full', errors.name ? 'alert_input' : ''].join(' ')}
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Суралцсан улс'
        message={errors.country?.message}
      >
        <Controller
          name='country'
          control={control}
          defaultValue={watch('country') ?? ''}
          render={({ field }) => (
            <input
              className={['w-full', errors.country ? 'alert_input' : ''].join(
                ' '
              )}
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Мэргэжил'
        message={errors.field?.message}
      >
        <Controller
          name='field'
          control={control}
          defaultValue={watch('field') ?? ''}
          render={({ field }) => (
            <input
              className={['w-full', errors.field ? 'alert_input' : ''].join(
                ' '
              )}
              {...field}
            />
          )}
        />
      </FormElement>
    </Modal>
  );
};

export default EducationAction;
