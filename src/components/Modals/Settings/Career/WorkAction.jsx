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
  date: Yup.lazy((value) =>
    Array.isArray(value)
      ? Yup.array()
          .required('Ажилласан огноогоо оруулна уу')
          .min(2, 'Ажилласан огноогоо бүрэн оруулна уу')
      : Yup.string().required('Ажилласан огноогоо оруулна уу')
  ),
  occupation: Yup.string().required('Албан тушаалаа оруулна уу'),
  field: Yup.string().required('Ажлын байрны чиглэлээ оруулна уу'),
  name: Yup.string().required('Байгууллагын нэрээ оруулна уу'),
});

const WorkAction = ({ open, data, setOpen, setData, setIsLoading }) => {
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
      startDate: moment(values.date[0]).format('YYYY-MM-DD HH:mm'),
      endDate: moment(values.date[1]).format('YYYY-MM-DD HH:mm'),
    };

    callPost(`${apiList.ceo}/experience`, DATA)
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
      title={`Ажлын туршлага ${data?.id ? 'засах' : 'нэмэх'}`}
      open={open}
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <FormElement
        label='Ажилласан огноо'
        message={errors.date?.message}
      >
        <Controller
          name='date'
          control={control}
          defaultValue={watch('date') ?? ''}
          render={({ field: { value, onChange } }) => {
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
        label='Албан тушаал'
        message={errors.occupation?.message}
      >
        <Controller
          name='occupation'
          control={control}
          defaultValue={watch('occupation') ?? ''}
          render={({ field }) => (
            <input
              className={[
                'w-full',
                errors.occupation ? 'alert_input' : '',
              ].join(' ')}
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Ажлын байрны чиглэл'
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

      <FormElement
        label='Байгууллагын нэр'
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
          render={({ field: { value, onChange } }) => (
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

export default WorkAction;
