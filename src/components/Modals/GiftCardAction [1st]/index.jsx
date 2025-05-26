'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { formatAmount, limitLengthNumberOnChange } from '@/lib/helper';
import { DatePicker, FormElement, InputAddon, Modal, RadioButton } from '@/ui';
import SystemSaveStep from './SystemSaveStep';

const schema = (generateType) => {
  let shape = {
    generateType: Yup.string().required('Үүсгэх төрөлөө сонгоно уу'),
  };

  if (generateType === 'system') {
    shape.quantity = Yup.string().required('Картын тоо ширхэгээ оруулна уу');
    shape.length = Yup.string().required('Картын уртаа оруулна уу');
  } else {
    shape.numbers = Yup.string().required('Картын дугаараа оруулна уу');
    shape.amount = Yup.string().required('Мөнгөн дүнгээ оруулна уу');
    shape.date = Yup.lazy((value) =>
      Array.isArray(value)
        ? Yup.array()
            .required('Хугацаагаа оруулна уу')
            .min(2, 'Хугацаагаа бүрэн оруулна уу')
        : Yup.string().required('Хугацаагаа оруулна уу')
    );
  }

  return Yup.object().shape(shape);
};

const GiftCardAction = ({ type, data, open, setIsLoading, setOpen }) => {
  const [section, setSection] = useState('generate');
  const [generateType, setGenerateType] = useState('write');
  const [codes, setCodes] = useState([
    '12345678',
    '98765432',
    '12345678',
    '98765432',
  ]);

  const {
    formState: { errors },
    control,
    reset,
    watch,
    setValue,
    handleSubmit,
  } = useForm({
    //  defaultValues: {
    //   generateType: '',
    //   quantity: '',
    //   length: '',
    //   numbers: '',
    //   amount: '',
    //   date: '',
    // },
    resolver: yupResolver(schema(generateType)),
  });

  const generateTypeOnChange = (e, onChange) => {
    const { value } = e.target;

    onChange(value);
    setGenerateType(value);

    if (value === 'system') {
      setValue('numbers', []);
      setValue('amount', '');
      setValue('date', '');
    }

    if (value === 'write') {
      setValue('quantity', '');
      setValue('length', '');
    }
  };

  const onClose = () => {
    setOpen(false);
    reset({});
  };

  const saveOnSubmit = (values) => {
    if (section === 'generate' && generateType === 'system') {
      setSection('save');
      return;
    }

    let DATA = {
      numbers: values.numbers,
      amount: formatAmount(values.amount).parse,
      startDate: moment(values.date[0]).format(dateFormats.WITHOUT_TIME),
      endDate: moment(values.date[1]).format(dateFormats.WITHOUT_TIME),
    };

    if (generateType === 'write' && section === 'generate') {
      console.log('[WRITE] data', DATA);
    } else {
      DATA = {
        ...DATA,
        quantity: parseInt(values.quantity),
        length: parseInt(values.length),
      };

      console.log('[SYSTEM] data', DATA);
    }
  };

  return (
    <Modal
      title={`Бэлгийн карт ${type}`}
      open={open}
      okText={
        section === 'generate' && generateType === 'system'
          ? 'Үргэлжлүүлэх'
          : 'Хадгалах'
      }
      cancelText='Буцах'
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onCancel={
        section === 'save' &&
        generateType === 'system' &&
        (() => setSection('generate'))
      }
      onClose={onClose}
    >
      {section === 'generate' ? (
        <>
          <FormElement
            label='Үүсгэх төрөл'
            message={errors.generateType?.message}
          >
            <Controller
              name='generateType'
              control={control}
              defaultValue={watch('generateType') ?? ''}
              render={({ field: { value, onChange } }) => (
                <div className='flex gap-4'>
                  <RadioButton
                    id='system'
                    name='generateType'
                    label='Системээс үүсгэх'
                    value='system'
                    checked={value === 'system'}
                    onChange={(e) => generateTypeOnChange(e, onChange)}
                  />

                  <RadioButton
                    id='write'
                    name='generateType'
                    label='Зохиох'
                    value='write'
                    checked={value === 'write'}
                    onChange={(e) => generateTypeOnChange(e, onChange)}
                  />
                </div>
              )}
            />
          </FormElement>

          <div
            className={
              watch('generateType') === 'system'
                ? 'flex flex-col gap-3'
                : 'hidden'
            }
          >
            <FormElement
              label='Картын тоо ширхэг'
              message={errors.quantity?.message}
            >
              <Controller
                name='quantity'
                control={control}
                defaultValue={watch('quantity') ?? ''}
                render={({ field }) => (
                  <input
                    className={[
                      'w-full',
                      errors.quantity ? 'alert_input' : '',
                    ].join(' ')}
                    type='number'
                    {...field}
                  />
                )}
              />
            </FormElement>

            <FormElement
              label='Нэг дугаарын нийт орон'
              message={errors.length?.message}
            >
              <Controller
                name='length'
                control={control}
                defaultValue={watch('length') ?? ''}
                render={({ field }) => (
                  <input
                    className={[
                      'w-full',
                      errors.length ? 'alert_input' : '',
                    ].join(' ')}
                    type='number'
                    {...field}
                  />
                )}
              />
            </FormElement>
          </div>

          <div
            className={
              watch('generateType') === 'write'
                ? 'flex flex-col gap-3'
                : 'hidden'
            }
          >
            <FormElement
              label='Картын дугаар'
              message={errors.numbers?.message}
            >
              <Controller
                name='numbers'
                control={control}
                defaultValue={watch('numbers') ?? ''}
                render={({ field: { value, onChange } }) => (
                  <input
                    className={[
                      'w-full',
                      errors.numbers ? 'alert_input' : '',
                    ].join(' ')}
                    value={value}
                    onChange={(e) => limitLengthNumberOnChange(e, onChange)}
                  />
                )}
              />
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
                render={({ field: { value, onChange } }) => {
                  const getDates = (dates) =>
                    dates?.length > 0
                      ? dates.map((date) => new Date(date))
                      : [];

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
          </div>
        </>
      ) : (
        <SystemSaveStep
          codes={codes}
          errors={errors}
          control={control}
          watch={watch}
        />
      )}
    </Modal>
  );
};

export default GiftCardAction;
