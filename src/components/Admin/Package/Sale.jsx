'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { formatAmount } from '@/lib/helper';
import { Checkbox, DatePicker, FormElement, InputAddon } from '@/ui';

const schema = (hasDuration) =>
  Yup.object().shape({
    percent: Yup.string().required('Хямдрах хувиа оруулна уу'),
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

const Sale = ({ amount, setOpen }) => {
  const [hasDuration, setHasDuration] = useState(false);

  const {
    formState: { errors },
    control,
    watch,
    getValues,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema(hasDuration)),
  });

  const saledAmount = watch('percent')
    ? amount - amount * (watch('percent') / 100)
    : '';

  const saveOnSumbit = () => {};

  return (
    <form
      className='flex flex-col gap-2'
      onSubmit={handleSubmit(saveOnSumbit)}
    >
      <div className='grid grid-cols-[2fr_1fr] gap-4'>
        <span>
          <p className='text-sm mb-[2px]'>Багцын үнэ:</p>
          <p className='h-[34px] flex items-center bg-grey rounded-lg px-2'>
            {formatAmount(amount).formatted}
          </p>
        </span>

        <FormElement
          label='Хямдрах хувь'
          message={errors.percent?.message}
        >
          <Controller
            name='percent'
            control={control}
            defaultValue={watch('percent')}
            render={({ field: { onChange, value } }) => (
              <InputAddon
                after='%'
                alert={errors.percent}
                value={value}
                onChange={onChange}
              />
            )}
          />
        </FormElement>
      </div>

      {saledAmount && (
        <div className='flex items-center gap-1 text-sm'>
          <b className='text-gray-700 font-medium'>Хямдралтай үнэ:</b>
          <p>{formatAmount(saledAmount).formatted}</p>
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
