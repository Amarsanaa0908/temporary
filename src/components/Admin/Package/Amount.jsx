'use client';

import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, InputAddon } from '@/ui';
import { useEffect } from 'react';

const schema = Yup.object({
  amt: Yup.string().required('Үнээ оруулна уу'),
});

const Amount = ({ amount, setOpen }) => {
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
    reset({ amt: amount });
  }, [amount]);

  const saveOnSumbit = () => {};

  return (
    <form
      className='flex flex-col gap-2'
      onSubmit={handleSubmit(saveOnSumbit)}
    >
      <FormElement
        message={errors.amt?.message}
        hideAsterisk
        shownInputAsterrisk
      >
        <Controller
          name='amt'
          control={control}
          defaultValue={watch('amt')}
          render={({ field: { onChange, value } }) => (
            <InputAddon
              after='₮'
              alert={errors.amt}
              value={value}
              onChange={onChange}
            />
          )}
        />
      </FormElement>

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

export default Amount;
