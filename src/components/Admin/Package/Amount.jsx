'use client';

import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, InputAddon } from '@/ui';
import { formatAmount } from '@/lib/helper';
import { apiList, callPatch } from '@/axios/api';

const schema = Yup.object({
  amt: Yup.string().required('Үнээ оруулна уу'),
});

const Amount = ({ info, setIsLoading, setOpen }) => {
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
    reset({ amt: info.amt });
  }, [info]);

  const saveOnSumbit = () => {
    setIsLoading(true);

    const DATA = {
      id: info.id,
      amt: parseInt(formatAmount(getValues('amt')).parse),
    };

    callPatch(`${apiList.admin}/package`, DATA).then((res) => {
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
      <FormElement
        message={errors.amt?.message}
        hideAsterisk
        shownInputAsterrisk
      >
        <Controller
          name='amt'
          control={control}
          defaultValue={watch('amt')}
          render={({ field: { value, onChange } }) => (
            <InputAddon
              after='₮'
              value={formatAmount(value, 1).formatted}
              alert={errors.amt}
              onChange={(e) =>
                onChange(formatAmount(e.target.value, 1).formatted)
              }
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
          Болих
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
