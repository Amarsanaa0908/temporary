'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { emailRegex, onlyNumberRegex } from '@/lib/regex';
import { phoneOnChange } from '@/lib/helper';
import { FormElement, Photo, Textarea } from '@/ui';
import { useBookingContext } from '@/context/BookingContext';
import BookingLayout from '@/layouts/BookingLayout';
import InfoBox from '@/components/Booking/InfoBox';
import PayBill from '@/components/Modals/Order/PayBill';

const schema = Yup.object({
  phoneNumber: Yup.string()
    .required('Утасны дугаараа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  email: Yup.string()
    .required('И-мэйл хаягаа оруулна уу')
    .matches(emailRegex.regex, emailRegex.msg),
  note: Yup.string(),
});

const Confirm = () => {
  const {
    APP_TEXT,
    functions: { calculateTotal, orderOnSumbit },
  } = useBookingContext();

  const [isLoading, setIsLoading] = useState(false);
  const [openPayBill, setOpenPayBill] = useState(false);
  const [invoice, setInvoice] = useState({});

  const {
    formState: { errors },
    control,
    watch,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const getTotalAmount = () => {
    const amount = calculateTotal().prePayment;

    return { int: amount, string: String(amount) };
  };

  return (
    <BookingLayout
      title='Захиалга баталгаажуулалт'
      nextPage='end'
    >
      <PayBill
        open={openPayBill}
        invoice={invoice}
        hideAlert
        totalAmount={() => getTotalAmount()}
        onClose={() => setOpenPayBill(false)}
      />

      <form
        className='lg:w-80'
        onSubmit={handleSubmit((vals) =>
          orderOnSumbit(vals, setIsLoading, setOpenPayBill, setInvoice)
        )}
      >
        <div className='lg:hidden border-b pb-4.5 mb-4.5'>
          <InfoBox />
        </div>

        <div className='flex flex-col gap-3'>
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

          <FormElement
            label='Тэмдэглэл'
            hideAsterisk
          >
            <Controller
              name='note'
              control={control}
              defaultValue={watch('note') ?? ''}
              render={({ field: { value, onChange } }) => (
                <Textarea
                  value={value}
                  shownCount
                  maxLength={200}
                  onChange={onChange}
                />
              )}
            />
          </FormElement>
        </div>

        <button
          className='first_btn flex w-full h-10 mt-4.5'
          type='submit'
          disabled={isLoading}
        >
          {isLoading ? <span className='load_spinner w-4' /> : 'Баталгаажуулах'}
        </button>
      </form>

      <div className='hidden lg:flex flex-col items-center mt-6'>
        <Photo
          className='w-[92px] h-[92px]'
          image='/images/app_qr_code.png'
          noIMG_URL
        />

        <b className='w-48 font-medium text-center'>{APP_TEXT}</b>
      </div>
    </BookingLayout>
  );
};

export default Confirm;
