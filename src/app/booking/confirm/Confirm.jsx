'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { emailRegex, onlyNumberRegex } from '@/lib/regex';
import { phoneOnChange } from '@/lib/helper';
import { FormElement, Photo } from '@/ui';
import BookingLayout from '@/layouts/BookingLayout';
import PayBill from '@/components/Modals/Order/PayBill';

const schema = Yup.object({
  phoneNumber: Yup.string()
    .required('Утасны дугаараа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  email: Yup.string()
    .required('И-мэйл хаягаа оруулна уу')
    .matches(emailRegex.regex, emailRegex.msg),
});

const Confirm = ({ title }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [openPayBill, setOpenPayBill] = useState(false);

  const {
    formState: { errors },
    control,
    watch,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const confirmHandler = () => {
    setIsLoading(true);

    setOpenPayBill(true);

    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <BookingLayout
      title={title}
      nextPage='end'
    >
      <PayBill
        open={openPayBill}
        totalAmount={() => ({ int: 120000, str: '120,000' })}
        onClose={() => setOpenPayBill(false)}
      />

      <div className='w-fit flex items-center gap-2 border rounded-full px-2 py-1'>
        <Photo
          className='w-6 h-6 rounded'
          image='/logos/logo_17.jpg'
          noIMG_URL
        />
        Сараа
      </div>

      <form
        className='w-[428px] mt-2'
        onSubmit={handleSubmit(confirmHandler)}
      >
        <div className='flex flex-col gap-2'>
          <FormElement
            label='Утасны дугаар'
            message={errors.phoneNumber?.message}
          >
            <Controller
              name='phoneNumber'
              control={control}
              defaultValue={watch('phoneNumber') ?? ''}
              render={({ field: { value, onChange } }) => (
                <input
                  className={[
                    'w-full h-10',
                    errors.phoneNumber ? 'alert_input' : '',
                  ].join(' ')}
                  value={value}
                  onChange={(e) => phoneOnChange(e, onChange)}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='И-мэйл хаяг'
            message={errors.email?.message}
          >
            <Controller
              name='email'
              control={control}
              defaultValue={watch('email') ?? ''}
              render={({ field: { value, onChange } }) => (
                <input
                  className={[
                    'w-full h-10',
                    errors.email ? 'alert_input' : '',
                  ].join(' ')}
                  value={value}
                  onChange={onChange}
                />
              )}
            />
          </FormElement>
        </div>

        <button
          className='first_btn w-full h-10 mt-4.5'
          type='submit'
          disabled={isLoading}
        >
          {isLoading ? <span className='load_spinner w-4' /> : 'Баталгаажуулах'}
        </button>
      </form>
    </BookingLayout>
  );
};

export default Confirm;
