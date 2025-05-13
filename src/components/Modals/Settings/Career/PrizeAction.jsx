'use client';

import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { DatePicker, FormElement, Modal, Textarea } from '@/ui';
import { apiList, callPost } from '@/axios/api';
import { useMainContext } from '@/context/MainContext';

const schema = Yup.object({
  startDate: Yup.string().required('Авсан оноо оруулна уу'),
  name: Yup.string().required('Шагнал урамшууллын нэрээ оруулна уу'),
});

const PrizeAction = ({ open, data, setOpen, setData, setIsLoading }) => {
  const { fetchUserStatus } = useMainContext();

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
      startDate: moment(values.startDate).format('YYYY-MM-DD HH:mm'),
    };

    callPost(`${apiList.ceo}/prize`, DATA)
      .then((res) => {
        if (res?.status) {
          DATA?.id || fetchUserStatus();

          onClose();
        }
      })
      .finally(() => setIsLoading(false));
  };

  return (
    <Modal
      title={`Шагнал урамшуулал ${data?.id ? 'засах' : 'нэмэх'}`}
      open={open}
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <FormElement
        label='Авсан он'
        message={errors.startDate?.message}
      >
        <Controller
          name='startDate'
          control={control}
          defaultValue={watch('startDate') ?? ''}
          render={({ field: { onChange, value } }) => (
            <DatePicker
              placeholder=' '
              value={value ? new Date(value) : null}
              alert={errors.startDate}
              onlyYearPicker
              onChange={onChange}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Шагнал урамшууллын нэр'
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
        label='Тайлбар'
        hideAsterisk
      >
        <Controller
          name='description'
          control={control}
          defaultValue={watch('description') ?? ''}
          render={({ field: { onChange, value } }) => (
            <Textarea
              className='w-full'
              rows={4}
              value={value}
              maxLength={200}
              shownCount
              onChange={onChange}
            />
          )}
        />
      </FormElement>
    </Modal>
  );
};

export default PrizeAction;
