'use client';

import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { formatAmount } from '@/lib/helper';
import { DatePicker, FormElement, InputAddon, Modal } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const schema = Yup.object().shape({
  amount: Yup.string().required('Мөнгөн дүнгээ оруулна уу'),
  date: Yup.lazy((value) =>
    Array.isArray(value)
      ? Yup.array()
          .required('Хугацаагаа оруулна уу')
          .min(2, 'Хугацаагаа бүрэн оруулна уу')
      : Yup.string().required('Хугацаагаа оруулна уу')
  ),
});

const GiftCardAction = ({ type, data, open, setIsLoading, setOpen }) => {
  useEffect(() => {
    if (open) {
      data &&
        reset({
          amount: data.value,
          date: [data.createdAt, data.expireAt],
        });
    } else {
      reset({});
    }
  }, [open, data]);

  const {
    formState: { errors },
    control,
    reset,
    watch,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onClose = () => {
    setOpen(false);
    reset({});
  };

  const saveOnSubmit = (values) => {
    let DATA = {
      value: parseInt(formatAmount(values.amount).parse),
      startAt: moment(values.date[0]).format(dateFormats.WITHOUT_TIME),
      expireAt: moment(values.date[1]).format(dateFormats.WITHOUT_TIME),
    };

    if (data?.id) {
      DATA = { id: data.id, ...DATA };
    }

    setIsLoading(true);

    callPost(`${apiList.service}/gift`, DATA)
      .then((res) => {
        if (res?.status) {
          onClose();
        }
      })
      .finally(() => setIsLoading(false));
  };

  return (
    <Modal
      title={`Бэлгийн карт ${type}`}
      open={open}
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <FormElement
        label='Мөнгөн дүн'
        message={errors.amount?.message}
      >
        <Controller
          name='amount'
          control={control}
          defaultValue={watch('amount') ?? ''}
          render={({ field: { onChange, value } }) => (
            <InputAddon
              after='₮'
              value={formatAmount(value, 1).formatted}
              alert={errors.amount}
              noArrow
              onChange={(e) =>
                onChange(formatAmount(e.target.value, 1).formatted)
              }
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Хүчинтэй хугацаа'
        message={errors.date?.message}
      >
        <Controller
          name='date'
          control={control}
          defaultValue={watch('date')}
          render={({ field: { onChange, value } }) => {
            const getDates = (dates) =>
              dates?.length > 0 ? dates.map((date) => new Date(date)) : [];

            return (
              <DatePicker
                value={getDates(value)}
                minDate={new Date()}
                alert={errors.date}
                onChange={(date) => onChange(getDates(date))}
                range
                shownCleaner
              />
            );
          }}
        />
      </FormElement>
    </Modal>
  );
};

export default GiftCardAction;
