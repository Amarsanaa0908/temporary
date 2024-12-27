'use client';

import { useEffect, useState } from 'react';
import { IoClose } from 'react-icons/io5';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { v4 as uuid } from 'uuid';
import moment from 'moment';
import { DatePicker, FormElement, InputAddon, RadioButton } from '@/ui';
import { dateFormats } from '@/lib/constants';
import { copyClipboard } from '@/lib/helper';
import { apiList, callPost } from '@/axios/api';
import { CopyIcon } from '@/utils/icons';

const schema = (generateType, availableType) =>
  Yup.object({
    packageType: Yup.string().required('Ажиллах багцаа сонгоно уу'),
    percent: Yup.string().required('Хөнгөлөлтийн хувиа оруулна уу'),
    count: Yup.string().required('Тоон хязгаараа оруулна уу'),
    available: Yup.string().required('Төрөлөө сонгоно уу'),
    users:
      availableType === 'choose'
        ? Yup.array()
            .required('Ашиглах харилцагчдаа оруулна уу')
            .min(1, 'Ашиглах харилцагчдаа оруулна уу')
        : null,
    date: Yup.lazy((value) =>
      Array.isArray(value)
        ? Yup.array()
            .required('Огноогоо оруулна уу')
            .min(2, 'Огноогоо бүрэн оруулна уу')
        : Yup.string().required('Огноогоо оруулна уу')
    ),
    name:
      generateType === 'system'
        ? Yup.string().required('Нэрээ оруулна уу')
        : null,
  });

const SaveStep = ({
  shownModal,
  data,
  generateType,
  codes,
  firstInfos,
  onCloseModal,
  setIsLoading,
}) => {
  const [availableType, setAvailableType] = useState('');
  const [choseUsers, setChoseUsers] = useState([]);

  const {
    formState: { errors },
    control,
    reset,
    watch,
    setValue,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema(generateType, availableType)),
  });

  useEffect(() => {
    if (shownModal) {
      reset(data);
    } else {
      reset({});
    }
  }, [shownModal, data]);

  const availableTypeOnChange = (e, onChange) => {
    const { value } = e.target;

    onChange(value);
    setAvailableType(value);

    if (watch('available') === 'choose') {
      setChoseUsers([]);
      setValue('users', []);
    } else {
      setChoseUsers('');
      setValue('users', '');
    }
  };

  const usersKeyDownHandler = (e, onChange) => {
    if (e.key === 'Enter') {
      const { value } = e.target;
      const adding = [...choseUsers, value];

      setChoseUsers(adding);
      onChange(adding);
    }
  };

  const removeUsersHandler = (user, onChange) => {
    const remove = choseUsers.filter((item) => item !== user);

    setChoseUsers(remove);
    onChange(remove);
  };

  const closeModalHandler = () => {
    reset({});
    onCloseModal();
  };

  const saveHandler = (values) => {
    setIsLoading(true);

    let DATA = {
      firstname: firstInfos.firstname,
      lastname: firstInfos.lastname,
      phone: firstInfos.phone,
      codes,
      packageType: values.packageType === 'all' ? '' : values.packageType,
      percent: parseInt(values.percent),
      count: parseInt(values.count),
      userIds: values.available === 'all' ? '' : values.users,
      startDate: moment(values.date[0]).format(dateFormats.WITHOUT_TIME),
      endDate: moment(values.date[1]).format(dateFormats.WITHOUT_TIME),
      name: values.name,
    };

    callPost(`${apiList.admin}/promo`, DATA).then((res) => {
      if (res?.status) {
        closeModalHandler();
      }

      setIsLoading(false);
    });
  };

  return (
    <div className='flex flex-col gap-3'>
      {codes?.length > 0 && (
        <div>
          <span
            className={[
              'flex items-center text-sm mb-[2px]',
              generateType === 'system' ? 'justify-between px-[6px]' : 'gap-1',
            ].join(' ')}
          >
            <p>
              Промо код
              {generateType === 'system' || ':'}
            </p>

            {generateType === 'system' ? (
              <p className='text-neutral-400'>Нийт: {codes.length}</p>
            ) : (
              <b className='font-semibold'>{codes[0]}</b>
            )}
          </span>

          {generateType === 'system' && (
            <ul className='max-h-32 overflow-scroll flex flex-wrap gap-2 border-2 rounded-xl px-2 py-3'>
              {codes.map((code) => (
                <li
                  key={uuid()}
                  className='text-sm border shadow rounded-full px-2'
                >
                  {code}
                </li>
              ))}
            </ul>
          )}

          {generateType === 'system' && (
            <div className='flex justify-end mt-1'>
              <input
                id='promoCodes'
                className='hidden'
                value={codes.join('\n')}
                readOnly
              />
              <button
                className='normal_btn h-auto gap-1 text-dark text-sm px-2 py-[2px]'
                onClick={() => copyClipboard(codes.join('\n'))}
              >
                Хуулах
                <CopyIcon size={18} />
              </button>
            </div>
          )}
        </div>
      )}

      <FormElement
        label='Ажиллах багц'
        message={errors.packageType?.message}
      >
        <Controller
          name='packageType'
          control={control}
          defaultValue={watch('packageType') ?? ''}
          render={({ field: { onChange, value } }) => (
            <div className='flex gap-4'>
              <RadioButton
                id='all_package'
                name='packageType'
                label='Бүгд'
                value='all'
                checked={value === 'all'}
                onChange={onChange}
              />

              <RadioButton
                id='pro'
                name='packageType'
                label='Pro'
                value='pro'
                checked={value === 'pro'}
                onChange={onChange}
              />

              <RadioButton
                id='team'
                name='packageType'
                label='Team'
                value='team'
                checked={value === 'team'}
                onChange={onChange}
              />

              <RadioButton
                id='business'
                name='packageType'
                label='Business'
                value='business'
                checked={value === 'business'}
                onChange={onChange}
              />
            </div>
          )}
        />
      </FormElement>

      <FormElement
        label='Хөнгөлөлтийн хувь'
        message={errors.percent?.message}
      >
        <Controller
          name='percent'
          control={control}
          defaultValue={watch('percent') ?? ''}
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
                alert={errors.percent}
                value={value}
                noArrow
                onChange={handleChange}
              />
            );
          }}
        />
      </FormElement>

      <FormElement
        label='Нэг харилцагч ашиглах боломжит тоон хязгаар'
        message={errors.count?.message}
      >
        <Controller
          name='count'
          control={control}
          defaultValue={watch('count') ?? ''}
          render={({ field }) => (
            <input
              className={['w-full', errors.count ? 'alert_input' : ''].join(
                ' '
              )}
              type='number'
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Ашиглах боломжтой харилцагчид'
        message={errors.available?.message}
      >
        <Controller
          name='available'
          control={control}
          defaultValue={watch('available') ?? ''}
          render={({ field: { onChange, value } }) => (
            <div className='flex gap-4'>
              <RadioButton
                id='all_users'
                name='available'
                label='Бүгд'
                value='all'
                checked={value === 'all'}
                onChange={(e) => availableTypeOnChange(e, onChange)}
              />

              <RadioButton
                id='choose'
                name='available'
                label='Дурын дугаараар'
                value='choose'
                checked={value === 'choose'}
                onChange={(e) => availableTypeOnChange(e, onChange)}
              />
            </div>
          )}
        />
      </FormElement>

      {watch('available') === 'choose' && (
        <FormElement
          label='Харилцагчдын утасны дугаар'
          message={errors.users?.message}
        >
          <Controller
            name='users'
            control={control}
            render={({ field: { onChange } }) => {
              const handleChange = (e) => {
                let newValue = e.target.value;

                newValue = newValue.replace(/\D/g, '');

                if (String(newValue).length <= 8) {
                  e.target.value = newValue;
                }

                String(newValue).length === 8 &&
                  usersKeyDownHandler(e, onChange);
              };

              return (
                <div className='w-full max-h-32 overflow-scroll flex flex-wrap gap-2 border-2 rounded-xl px-2 py-3'>
                  {choseUsers?.map((user) => (
                    <p
                      key={uuid()}
                      className='h-7 flex justify-center items-center gap-1 text-sm border shadow rounded-full px-2'
                    >
                      {user}
                      <button
                        className='normal_btn h-fit border-0 p-0'
                        onClick={() => removeUsersHandler(user, onChange)}
                      >
                        <IoClose />
                      </button>
                    </p>
                  ))}

                  <input
                    key={uuid()}
                    className='no_arrow w-24 h-7'
                    placeholder='Бичих...'
                    maxLength={8}
                    onInput={handleChange}
                    onKeyDown={handleChange}
                  />
                </div>
              );
            }}
          />
        </FormElement>
      )}

      <FormElement
        label='Огноо'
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

      {generateType === 'system' && (
        <FormElement
          label='Промо нэр'
          message={errors.name?.message}
        >
          <Controller
            name='name'
            control={control}
            defaultValue={watch('name') ?? ''}
            render={({ field }) => (
              <input
                className={['w-full', errors.name ? 'alert_input' : ''].join(
                  ' '
                )}
                {...field}
              />
            )}
          />
        </FormElement>
      )}

      <div className='flex gap-4 mt-2'>
        <button
          className='normal_btn w-full'
          type='button'
          onClick={closeModalHandler}
        >
          Болих
        </button>

        <button
          className='w-full'
          onClick={handleSubmit(saveHandler)}
        >
          Хадгалах
        </button>
      </div>
    </div>
  );
};

export default SaveStep;
