'use client';

import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { copyClipboard } from '@/lib/helper';
import { CopyIcon } from '@/utils/icons';
import {
  nameCyrillicRegex,
  nameUppercaseRegex,
  onlyNumberRegex,
} from '@/lib/regex';
import { DatePicker, FormElement, Modal } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const schema = Yup.object({
  firstname: Yup.string()
    .required('Овогоо оруулна уу')
    .matches(nameCyrillicRegex.regex, nameCyrillicRegex.msg)
    .matches(nameUppercaseRegex.regex, nameUppercaseRegex.msg),
  lastname: Yup.string()
    .required('Нэрээ оруулна уу')
    .matches(nameCyrillicRegex.regex, nameCyrillicRegex.msg)
    .matches(nameUppercaseRegex.regex, nameUppercaseRegex.msg),
  phone: Yup.string()
    .required('Утасны дугаараа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  promoCode: Yup.string().required('Промо кодоо оруулна уу'),
  endDate: Yup.string().required('Дуусах огноогоо оруулна уу'),
});

const EditPromo = ({ open, data, setIsLoading, setOpen }) => {
  const {
    formState: { errors },
    control,
    reset,
    watch,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (open) {
      reset(data);
    } else {
      reset({});
    }
  }, [open, data]);

  const promoCodes = data?.codes?.map((item) => item.code);

  const onClose = () => {
    reset({});
    setOpen(false);
  };

  const saveOnSubmit = (values) => {
    setIsLoading(true);

    let DATA = {
      ...values,
      codes: data?.codes?.length === 1 ? [values.promoCode] : promoCodes,
      name: values.promoCode,
      startDate: moment(values.startDate).format(dateFormats.WITHOUT_TIME),
      endDate: moment(values.endDate).format(dateFormats.WITHOUT_TIME),
    };

    delete DATA.promoCode;

    callPost(`${apiList.admin}/promo`, DATA).then((res) => {
      if (res?.status) {
        onClose();
      }

      setIsLoading(false);
    });
  };

  return (
    <Modal
      title='Промо код засах'
      open={open}
      enableForm
      onClose={onClose}
      onCancel={onClose}
      onOK={handleSubmit(saveOnSubmit)}
    >
      {data?.codes?.length > 1 && (
        <div>
          <span className='flex items-center justify-between text-sm px-[6px] mb-[2px]'>
            <p>Промо код</p>

            <p className='text-neutral-400'>Нийт: {data.codes.length}</p>
          </span>

          <ul className='max-h-32 overflow-scroll flex flex-wrap gap-2 border rounded-xl px-2 py-3'>
            {data.codes.map((item) => (
              <li
                key={item.id}
                className='text-sm border shadow rounded-full px-2'
              >
                {item.code}
              </li>
            ))}
          </ul>

          <div className='flex justify-end mt-1'>
            <input
              id='promoCodes'
              className='hidden'
              value={promoCodes.join('\n')}
              readOnly
            />
            <button
              className='normal_btn h-auto gap-1 text-dark text-sm px-2 py-[2px]'
              type='button'
              onClick={() => copyClipboard(promoCodes.join('\n'))}
            >
              Хуулах
              <CopyIcon size={18} />
            </button>
          </div>
        </div>
      )}

      <FormElement
        label='Овог'
        message={errors.lastname?.message}
      >
        <Controller
          name='lastname'
          control={control}
          defaultValue={watch('lastname') ?? ''}
          render={({ field }) => (
            <input
              className={['w-full', errors.lastname ? 'alert_input' : ''].join(
                ' '
              )}
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Нэр'
        message={errors.firstname?.message}
      >
        <Controller
          name='firstname'
          control={control}
          defaultValue={watch('firstname') ?? ''}
          render={({ field }) => (
            <input
              className={['w-full', errors.firstname ? 'alert_input' : ''].join(
                ' '
              )}
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Утасны дугаар'
        message={errors.phone?.message}
      >
        <Controller
          name='phone'
          control={control}
          defaultValue={watch('phone') ?? ''}
          render={({ field }) => (
            <input
              className={[
                'no_arrow w-full',
                errors.phone ? 'alert_input' : '',
              ].join(' ')}
              type='number'
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label={`Промо код${data?.codes?.length > 1 ? 'ын нэр' : ''}`}
        message={errors.promoCode?.message}
      >
        <Controller
          name='promoCode'
          control={control}
          defaultValue={watch('promoCode') ?? ''}
          render={({ field: { value, onChange } }) => {
            const handleChange = (e) => {
              const { value } = e.target;
              const uppercase = String(value).toUpperCase();

              onChange(uppercase);
            };

            return (
              <input
                className={['w-full', errors.codes ? 'alert_input' : ''].join(
                  ' '
                )}
                value={value}
                onChange={handleChange}
              />
            );
          }}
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
          render={({ field: { value, onChange } }) => (
            <DatePicker
              value={value ? new Date(value) : null}
              minDate={new Date()}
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

export default EditPromo;
