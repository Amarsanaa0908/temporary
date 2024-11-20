'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { useMainContext } from '@/context/MainContext';
import { DatePicker, FormElement, Modal, Select } from '@/ui';
import { dateFormats } from '@/lib/constants';
import { apiList, callGet, callPost } from '@/axios/api';

const schema = Yup.object({
  code: Yup.string().required('Промо кодоо оруулна уу'),
  percent: Yup.string().required('Хөнгөлөлтийн хувиа оруулна уу'),
  start_date: Yup.string().required('Эхлэх хугацаагаа оруулна уу'),
  end_date: Yup.string().required('Дуусах хугацаагаа оруулна уу'),
});

const ActivatePromo = ({ data, open, setOpen }) => {
  const { setReload } = useMainContext();

  const [isMounted, setIsMounted] = useState(false);
  const [codes, setCodes] = useState([]);

  useEffect(() => {
    if (open) {
      callGet(`${apiList.promo}/`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const _options = items.map((item) => ({
            value: item.id,
            label: item.promoCode,
          }));

          setCodes(_options);
        }

        setIsMounted(true);
      });
    }
  }, [open]);

  const {
    formState: { errors },
    control,
    getValues,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const getCodeValue = () => {
    if (data?.code && codes?.length > 0) {
      const find = codes.find((item) => item.label === data.code);

      return find ? find.value : null;
    }
  };

  const onClose = () => {
    setOpen(false);
    reset();
  };

  const saveHandler = () => {
    // setReload(true);

    const DATA = {
      id: getValues('code'),
      percent: parseInt(getValues('percent')),
      startDate: moment(getValues('start_date')).format(
        dateFormats.WITHOUT_TIME
      ),
      endDate: moment(getValues('end_date')).format(dateFormats.WITHOUT_TIME),
    };

    callPost(`${apiList.promo}/activate`, DATA).then((res) => {
      if (res?.status) {
        onClose();
      }

      setReload(false);
    });
  };

  return (
    isMounted && (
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
            defaultValue={getCodeValue()}
            render={({ field: { onChange, value } }) => (
              <span className='w-full'>
                <Select
                  options={codes}
                  value={value}
                  alert={errors.code}
                  hiddenClear
                  onChange={(opt) => onChange(opt && opt.value)}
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
            defaultValue={data && data.percent}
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
          message={errors.start_date?.message}
        >
          <Controller
            name='start_date'
            control={control}
            defaultValue={data?.startDate ? new Date(data.startDate) : null}
            render={({ field: { onChange, value } }) => (
              <DatePicker
                value={value}
                alert={errors.start_date}
                onChange={onChange}
                shownCleaner
              />
            )}
          />
        </FormElement>

        <FormElement
          label='Дуусах огноо'
          message={errors.end_date?.message}
        >
          <Controller
            name='end_date'
            control={control}
            defaultValue={data?.endDate ? new Date(data.endDate) : null}
            render={({ field: { onChange, value } }) => (
              <DatePicker
                value={value}
                alert={errors.end_date}
                onChange={onChange}
                shownCleaner
              />
            )}
          />
        </FormElement>
      </Modal>
    )
  );
};

export default ActivatePromo;
