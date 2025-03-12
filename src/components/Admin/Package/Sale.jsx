'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { formatAmount } from '@/lib/helper';
import { Checkbox, DatePicker, FormElement, InputAddon } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const schema = (hasDuration) =>
  Yup.object().shape({
    discount: Yup.string().required('Хямдрах хувиа оруулна уу'),
    date: hasDuration
      ? Yup.lazy((value) =>
          Array.isArray(value)
            ? Yup.array()
                .required('Хугацаагаа сонгоно уу')
                .min(2, 'Хугацаагаа бүрэн оруулна уу')
            : Yup.string().required('Хугацаагаа сонгоно уу')
        )
      : null,
  });

const Sale = ({ info, setIsLoading, setOpen }) => {
  const [hasDuration, setHasDuration] = useState(false);

  const {
    formState: { errors },
    control,
    watch,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema(hasDuration)),
  });

  const getSaledAmount = () => {
    const { amt } = info;
    let saled = '';

    if (watch('discount')) {
      saled = amt - amt * (watch('discount') / 100);
    }

    return saled;
  };

  const saveOnSumbit = (values) => {
    setIsLoading(true);

    const { discount } = values;

    let DATA = {
      id: info.id,
      discount,
      comparePrice: String(info.amt),
      price: discount > 0 ? String(getSaledAmount()) : '0',
      startDate: '',
      endDate: '',
    };

    if (hasDuration) {
      DATA = {
        ...DATA,
        startDate: moment(values.date[0]).format(dateFormats.WITHOUT_TIME),
        endDate: moment(values.date[1]).format(dateFormats.WITHOUT_TIME),
      };
    }

    callPost(`${apiList.admin}/package`, DATA).then((res) => {
      if (res?.status) {
        setOpen(false);
      }

      setIsLoading(false);
    });
  };

  return (
    <form
      className='flex flex-col gap-2'
      onSubmit={handleSubmit(saveOnSumbit)}
    >
      <div className='grid grid-cols-[2fr_1fr] gap-4'>
        <span>
          <p className='text-sm mb-[2px]'>Багцын үнэ:</p>
          <p className='h-[34px] flex items-center bg-grey rounded-lg px-2'>
            {formatAmount(info.amt).formatted}
          </p>
        </span>

        <FormElement
          label='Хямдрах хувь'
          message={errors.discount?.message}
        >
          <Controller
            name='discount'
            control={control}
            defaultValue={watch('discount') ?? ''}
            render={({ field: { onChange, value } }) => {
              const handleChange = (e) => {
                const { value } = e.target;

                if (
                  value === '' ||
                  (Number(value) <= 100 && /^\d*$/.test(value))
                ) {
                  onChange(value);
                }
              };

              return (
                <InputAddon
                  after='%'
                  alert={errors.discount}
                  value={value}
                  noArrow
                  onChange={handleChange}
                />
              );
            }}
          />
        </FormElement>
      </div>
      {getSaledAmount() && (
        <div className='flex items-center gap-1 text-sm'>
          <b className='text-gray-700 font-medium'>Хямдралтай үнэ:</b>
          <p>{formatAmount(getSaledAmount()).formatted}</p>
        </div>
      )}
      <Checkbox
        checked={hasDuration}
        onChange={(e) => setHasDuration(e.target.checked)}
      >
        Хугацаатай
      </Checkbox>
      {hasDuration && (
        <FormElement
          label='Хугацаа'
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
      )}

      <div className='flex gap-4 mt-4'>
        <button
          className='normal_btn w-full'
          type='button'
          onClick={() => setOpen(false)}
        >
          Буцах
        </button>

        <button
          className='w-full'
          type='submit'
        >
          Хадгалах
        </button>
      </div>
    </form>
  );
};

export default Sale;
