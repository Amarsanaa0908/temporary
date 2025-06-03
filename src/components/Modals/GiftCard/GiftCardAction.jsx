'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { formatAmount } from '@/lib/helper';
import { DatePicker, FormElement, InputAddon, Modal, Photo } from '@/ui';
import { apiList, callPost } from '@/axios/api';
import CardDesign from './CardDesign';

const schema = Yup.object().shape({
  design: Yup.object().required('Дизайнаа сонгоно уу'),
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
  const [openDesign, setOpenDesign] = useState(false);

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
    setValue,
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
      image: watch('design').img,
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
    <>
      <CardDesign
        open={openDesign}
        chosenDesign={watch('design')}
        setOpen={setOpenDesign}
        setChosenDesign={(value) => setValue('design', value)}
      />

      <Modal
        title={`Бэлгийн карт ${type}`}
        open={open}
        enableForm
        onOK={handleSubmit(saveOnSubmit)}
        onClose={onClose}
      >
        <FormElement
          label=' '
          message={errors.design?.message}
          hideAsterisk
          shownInputAsterrisk
        >
          <div className='w-full flex flex-col items-center gap-3'>
            <Photo
              className='h-[104px]'
              image={
                watch('design')?.preview
                  ? watch('design').preview
                  : watch('design')?.img
              }
              noIMG_URL={String(watch('design')?.code).includes('ORGAGIFT')}
            />

            <button
              className='normal_btn h-6 bg-primary/30 outline-primary/30 px-1'
              type='button'
              onClick={() => setOpenDesign(true)}
            >
              Дизайн сонгох
            </button>
          </div>
        </FormElement>

        <FormElement
          label='Мөнгөн дүн'
          message={errors.amount?.message}
        >
          <Controller
            name='amount'
            control={control}
            defaultValue={watch('amount') ?? ''}
            render={({ field: { value, onChange } }) => (
              <InputAddon
                after='₮'
                value={formatAmount(value, 1).formatted}
                alert={errors.amount}
                noArrow
                onChange={onChange}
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
            render={({ field: { value, onChange } }) => {
              const normalizeDates = (dates) =>
                dates?.length > 0 ? dates.map((date) => new Date(date)) : [];

              return (
                <DatePicker
                  value={normalizeDates(value)}
                  minDate={new Date()}
                  alert={errors.date}
                  onChange={(date) => onChange(normalizeDates(date))}
                  range
                  shownCleaner
                />
              );
            }}
          />
        </FormElement>
      </Modal>
    </>
  );
};

export default GiftCardAction;
