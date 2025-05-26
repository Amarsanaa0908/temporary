'use client';

import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import {
  nameCyrillicRegex,
  nameUppercaseRegex,
  onlyNumberRegex,
} from '@/lib/regex';
import { FormElement, RadioButton } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const schema = (generateType) =>
  Yup.object({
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
    generateType: Yup.string().required('Үүсгэх төрөлөө сонгоно уу'),
    quantity:
      generateType === 'system'
        ? Yup.string().required('Промо кодын тоогоо оруулна уу')
        : null,
    length:
      generateType === 'system'
        ? Yup.string().required('Промо кодын уртаа оруулна уу')
        : null,
    codes:
      generateType === 'write'
        ? Yup.string().required('Промо кодоо оруулна уу')
        : null,
  });

const GenerateStep = ({
  generateType,
  initialInfos,
  generating,
  onCloseModal,
  setSection,
  setGenerateType,
  setGenerating,
  setCodes,
  setFirstInfos,
}) => {
  const {
    formState: { errors },
    control,
    reset,
    watch,
    setValue,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema(generateType)),
  });

  useEffect(() => {
    reset(initialInfos);
  }, [initialInfos]);

  const generateTypeOnChange = (e, onChange) => {
    const { value } = e.target;

    onChange(value);
    setGenerateType(value);

    if (value === 'system') {
      setValue('codes', []);
    }

    if (value === 'write') {
      setValue('quantity', '');
      setValue('length', '');
    }
  };

  const closeModalHandler = () => {
    reset({});
    onCloseModal();
  };

  const nextHandler = (values) => {
    if (watch('generateType') === 'system') {
      setGenerating(true);

      callPost(`${apiList.admin}/promo/generate`, {
        length: parseInt(values.length),
        quantity: parseInt(values.quantity),
      }).then((res) => {
        if (res?.status) {
          setSection('save');
          setCodes(res.data);
        }

        setGenerating(false);
      });
    } else {
      setSection('save');
    }

    setFirstInfos(values);
  };

  const renderGenerateCode = () => {
    if (watch('generateType') === 'write') {
      return (
        <FormElement
          label='Промо код'
          message={errors.codes?.message}
        >
          <Controller
            name='codes'
            control={control}
            defaultValue={watch('codes') ?? ''}
            render={({ field: { value, onChange } }) => {
              const handleChange = (e) => {
                const { value } = e.target;
                const uppercase = String(value).toUpperCase();

                const code = [];
                code.push(uppercase);

                setCodes(code);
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
      );
    }

    if (watch('generateType') === 'system') {
      return (
        <>
          <FormElement
            label='Купоны ширхэг'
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
            label='Нэг кодын нийт орон'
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
                  {...field}
                />
              )}
            />
          </FormElement>
        </>
      );
    }
  };

  return (
    <form
      className='flex flex-col gap-3'
      onSubmit={handleSubmit(nextHandler)}
    >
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

      {renderGenerateCode()}

      <button
        className='w-full'
        type='submit'
        disabled={generating}
      >
        {generating ? <span className='load_spinner w-4' /> : 'Үргэлжлүүлэх'}
      </button>
    </form>
  );
};

export default GenerateStep;
