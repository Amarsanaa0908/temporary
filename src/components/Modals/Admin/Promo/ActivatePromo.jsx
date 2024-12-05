'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { DatePicker, FormElement, Modal, Select } from '@/ui';
import { dateFormats } from '@/lib/constants';
import { apiList, callGet, callPost } from '@/axios/api';

const schema = Yup.object({
  code: Yup.string().required('Промо кодоо оруулна уу'),
  percent: Yup.string().required('Хөнгөлөлтийн хувиа оруулна уу'),
  startDate: Yup.string().required('Эхлэх хугацаагаа оруулна уу'),
  endDate: Yup.string().required('Дуусах хугацаагаа оруулна уу'),
});

const ActivatePromo = ({ data, open, setIsLoading, setOpen }) => {
  const [codes, setCodes] = useState([]);

  const {
    formState: { errors },
    control,
    watch,
    getValues,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (open) {
      callGet(`${apiList.promo}/`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const _options = items.map((item) => ({
            value: item.id,
            label: item.promoCode,
          }));

          const find = _options.find((item) => item.label === data?.code);
          const DATA = { ...data, code: find ? find.value : null };

          setCodes(_options);
          reset(DATA);
        }
      });
    } else {
      reset({});
    }
  }, [open, data]);

  const onClose = () => {
    reset({});
    setOpen(false);
  };

  const saveHandler = () => {
    setIsLoading(true);

    const DATA = {
      id: getValues('code'),
      percent: parseInt(getValues('percent')),
      startDate: moment(getValues('startDate')).format(
        dateFormats.WITHOUT_TIME
      ),
      endDate: moment(getValues('endDate')).format(dateFormats.WITHOUT_TIME),
    };

    callPost(`${apiList.promo}/activate`, DATA).then((res) => {
      if (res?.status) {
        onClose();
      }

      setIsLoading(false);
    });
  };

  return (
    <Modal
      title='Промо код идэвхжүүлэх'
      open={open}
      enableForm
      onOK={handleSubmit(saveHandler)}
      onClose={onClose}
    >
      <FormElement
        label='Промо код'
        message={errors.code?.message}
      >
        <Controller
          name='code'
          control={control}
          defaultValue={watch('code')}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={codes}
                value={value}
                alert={errors.code}
                hiddenClear
                onChange={(sel) => onChange(sel && sel.value)}
              />
            </span>
          )}
        />
      </FormElement>

      <FormElement
        label='Хөнгөлөлтийн хувь'
        message={errors.percent?.message}
      >
        <Controller
          name='percent'
          control={control}
          defaultValue={watch('percent') ?? ''}
          render={({ field }) => (
            <input
              className={['w-full', errors.percent ? 'alert_input' : ''].join(
                ' '
              )}
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Эхлэх огноо'
        message={errors.startDate?.message}
      >
        <Controller
          name='startDate'
          control={control}
          defaultValue={watch('startDate')}
          render={({ field: { onChange, value } }) => (
            <DatePicker
              value={value ? new Date(value) : null}
              alert={errors.startDate}
              onChange={onChange}
              shownCleaner
            />
          )}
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
              shownCleaner
            />
          )}
        />
      </FormElement>
    </Modal>
  );
};

export default ActivatePromo;
