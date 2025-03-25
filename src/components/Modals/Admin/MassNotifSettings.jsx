'use client';

import { useEffect, useState } from 'react';
import moment from 'moment';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { DatePicker, FormElement, Modal, RadioButton, Select } from '@/ui';
import { dateFormats } from '@/lib/constants';
import { apiList, callGet, callPost } from '@/axios/api';

const schema = (isTime) =>
  Yup.object({
    user: Yup.string().required('Харилцагчаа оруулна уу'),
    number: Yup.string().required('Илгээх эрхийн тоогоо оруулна уу'),
    is_time: Yup.string().required('Хоосон байна'),
    start_date:
      isTime === 'yes'
        ? Yup.string().required('Эхлэх хугацаагаа оруулна уу')
        : null,
    end_date:
      isTime === 'yes'
        ? Yup.string().required('Дуусах хугацаагаа оруулна уу')
        : null,
  });

const MassNotifSettings = ({ data, type, open, setIsLoading, setOpen }) => {
  const [userOptions, setUserOptions] = useState([]);
  const [isTime, setIsTime] = useState('');

  const {
    formState: { errors },
    control,
    reset,
    watch,
    getValues,
    setValue,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema(isTime)),
  });

  useEffect(() => {
    if (open) {
      callGet(`${apiList.admin}/user`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const _options = items.map((item) => ({
            value: `${item.id}, ${item.name}, ${item.username}`,
            label: `${item.name}, ${item.username}`,
          }));

          setUserOptions(_options);
        }
      });
    }
  }, [open]);

  useEffect(() => {
    if (open && data) {
      const _data = {
        user: data.userId + ', ' + data.firstName + ', ' + data.username,
        number: data.limitCnt,
        is_time: data.startDate && data.endDate ? 'yes' : 'no',
        start_date: data.startDate,
        end_date: data.endDate,
      };

      reset(_data);
      setIsTime(_data.is_time);
    } else {
      reset({});
    }
  }, [open, data]);

  const isTimeOnChange = (e, onChange) => {
    const { value } = e.target;

    onChange(value);
    setIsTime(value);

    if (value !== 'yes') {
      setValue('start_date', '');
      setValue('end_date', '');
    }
  };

  const onClose = () => {
    setIsTime('');
    reset({});

    setOpen(false);
  };

  const saveOnSubmit = () => {
    setIsLoading(true);

    const userId = String(getValues('user')).split(',')[0];

    let DATA;
    DATA = {
      userId,
      number: parseInt(getValues('number')),
      startDate:
        isTime == 'yes'
          ? moment(new Date(getValues('start_date'))).format(
              dateFormats.WITHOUT_TIME
            )
          : '',
      endDate:
        isTime === 'yes'
          ? moment(new Date(getValues('end_date'))).format(
              dateFormats.WITHOUT_TIME
            )
          : '',
    };

    callPost(`${apiList.notification}/count`, DATA).then((res) => {
      if (res?.status) {
        setIsLoading(false);
        onClose();
      }
    });
  };

  return (
    <Modal
      title={`Эрх ${type}`}
      open={open}
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <FormElement
        label='Харилцагч'
        message={errors.user?.message}
      >
        <Controller
          name='user'
          control={control}
          defaultValue={watch('user')}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={userOptions}
                value={value}
                alert={errors.user}
                onChange={(sel) => onChange(sel && sel.value)}
              />
            </span>
          )}
        />
      </FormElement>

      <FormElement
        label='Илгээх эрхийн тоо'
        message={errors.number?.message}
      >
        <Controller
          name='number'
          control={control}
          defaultValue={watch('number') ?? ''}
          render={({ field }) => (
            <input
              className={['w-full', errors.number ? 'alert_input' : ''].join(
                ' '
              )}
              type='number'
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Хугацаатай эсэх'
        message={errors.is_time?.message}
      >
        <Controller
          name='is_time'
          control={control}
          defaultValue={watch('is_time')}
          render={({ field: { onChange, value } }) => (
            <div className='flex gap-4'>
              <RadioButton
                id='yes'
                name='is_time'
                label='Тийм'
                value='yes'
                checked={value === 'yes'}
                onChange={(e) => isTimeOnChange(e, onChange)}
              />

              <RadioButton
                id='no'
                name='is_time'
                label='Үгүй'
                value='no'
                checked={value === 'no'}
                onChange={(e) => isTimeOnChange(e, onChange)}
              />
            </div>
          )}
        />
      </FormElement>

      {watch('is_time') === 'yes' && (
        <>
          <FormElement
            label='Илгээх боломжит хугацаа (эхлэх)'
            message={errors.start_date?.message}
          >
            <Controller
              name='start_date'
              control={control}
              defaultValue={watch('start_date')}
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  value={value ? new Date(value) : null}
                  minDate={new Date()}
                  alert={errors.start_date}
                  shownCleaner
                  onChange={onChange}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Илгээх боломжит хугацаа (дуусах)'
            message={errors.end_date?.message}
          >
            <Controller
              name='end_date'
              control={control}
              defaultValue={watch('end_date')}
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  value={value ? new Date(value) : null}
                  minDate={watch('start_date')}
                  alert={errors.end_date}
                  shownCleaner
                  onChange={onChange}
                />
              )}
            />
          </FormElement>
        </>
      )}
    </Modal>
  );
};

export default MassNotifSettings;
