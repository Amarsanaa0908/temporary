'use client';

import { useEffect, useState } from 'react';
import Modal from 'react-minimal-modal';
import moment from 'moment';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { DatePicker, FormElement, RadioButton, Select } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { dateFormats } from '@/lib/constants';
import { apiList, callGet, callPost } from '@/axios/api';

const MassNotifSettings = ({ data, type, open, setOpen }) => {
  const { setReload } = useMainContext();

  const [isMounted, setIsMounted] = useState(false);
  const [info, setInfo] = useState();
  const [userOptions, setUserOptions] = useState([]);
  const [isTime, setIsTime] = useState(false);

  const schema = Yup.object({
    user: Yup.string().required('Харилцагчаа оруулна уу'),
    number: Yup.string().required('Илгээх эрхийн тоогоо оруулна уу'),
    is_time: Yup.string().required('Хоосон байна'),

    startDate: isTime ? Yup.string().required('Хоосон байна') : '',
    endDate: isTime ? Yup.string().required('Хоосон байна') : '',
  });

  const {
    formState: { errors },
    control,
    setValue,
    getValues,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (open) {
      const _info = {
        user: data.userId + ', ' + data.firstName + ', ' + data.username,
        number: data.limitCnt,
        is_time: data.startDate && data.endDate ? 'yes' : 'no',
        startDate: data.startDate,
        endDate: data.endDate,
      };

      setInfo(_info);
      setIsTime(_info.is_time);

      setValue('user', _info.user);
      setValue('number', _info.number);
      setValue('is_time', _info.is_time);
      setValue('startDate', _info.startDate);
      setValue('endDate', _info.endDate);

      callGet(`${apiList.admin}/user`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const _options = items.map((item) => ({
            value: `${item.id}, ${item.name}, ${item.username}`,
            label: `${item.name}, ${item.username}`,
          }));

          setUserOptions(_options);
        }
      });

      setIsMounted(true);
    }
  }, [open, data, setValue]);

  const isTimeOnChange = (e, onChange) => {
    onChange(e.target.checked);
    setIsTime(e.target.checked);

    if (e.target.checked === false) {
      setValue('startDate', '');
      setValue('endDate', '');
    }
  };

  const onClose = () => {
    setOpen(false);
    reset();
  };

  const saveOnClick = () => {
    setReload(true);

    const userId = String(getValues('user')).split(',')[0];

    let DATA;

    DATA = {
      userId,
      number: parseInt(getValues('number')),
      startDate: isTime
        ? moment(getValues('startDate')).format(dateFormats.WITHOUT_TIME)
        : '',
      endDate: isTime
        ? moment(getValues('endDate')).format(dateFormats.WITHOUT_TIME)
        : '',
    };

    callPost(`${apiList.notification}/count`, DATA).then((res) => {
      if (res?.status) {
        setReload(false);
        onClose();
      }
    });
  };

  return (
    isMounted && (
      <Modal
        className='overflow-visible'
        title={`Эрх ${type}`}
        open={open}
        onClose={onClose}
      >
        <form
          className='flex flex-col gap-2'
          onSubmit={handleSubmit(saveOnClick)}
        >
          <FormElement
            label='Харилцагч'
            message={errors.user?.message}
          >
            <Controller
              name='user'
              control={control}
              defaultValue={info?.user}
              render={({ field: { onChange, value } }) => (
                <span className='w-full'>
                  <Select
                    options={userOptions}
                    value={value}
                    alert={errors.user}
                    hiddenClear
                    rounded
                    onChange={(opt) => onChange(opt && opt.value)}
                  />
                </span>
              )}
            />
          </FormElement>

          <FormElement
            label='Илгээх эрхийн тоо'
            message={errors.number?.message}
          >
            <Controller
              name='number'
              control={control}
              defaultValue={info?.number}
              render={({ field }) => (
                <input
                  className={[
                    'rounded_input w-full',
                    errors.number ? 'alert_input' : '',
                  ].join(' ')}
                  type='number'
                  {...field}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Хугацаатай эсэх'
            message={errors.is_time?.message}
          >
            <Controller
              name='is_time'
              control={control}
              defaultValue={info?.is_time}
              render={({ field: { onChange, value } }) => (
                <div className='flex gap-4'>
                  <RadioButton
                    id='withTime'
                    name='is_time'
                    label='Тийм'
                    value={true}
                    defaultChecked={value === 'yes'}
                    onChange={(e) => isTimeOnChange(e, onChange)}
                  />

                  <RadioButton
                    id='withoutTime'
                    name='is_time'
                    label='Үгүй'
                    value={false}
                    defaultChecked={value === 'no'}
                    onChange={(e) => isTimeOnChange(e, onChange)}
                  />
                </div>
              )}
            />
          </FormElement>

          {isTime && (
            <>
              <FormElement
                label='Илгээх боломжит хугацаа (эхлэх)'
                message={errors.startDate?.message}
              >
                <Controller
                  name='startDate'
                  control={control}
                  defaultValue={info?.startDate}
                  render={({ field: { onChange, value } }) => (
                    <DatePicker
                      value={new Date(value)}
                      alert={errors.startDate}
                      onChange={onChange}
                      shownCleaner
                    />
                  )}
                />
              </FormElement>

              <FormElement
                label='Илгээх боломжит хугацаа (дуусах)'
                message={errors.endDate?.message}
              >
                <Controller
                  name='endDate'
                  control={control}
                  defaultValue={info?.endDate}
                  render={({ field: { onChange, value } }) => (
                    <DatePicker
                      value={new Date(value)}
                      alert={errors.endDate}
                      onChange={onChange}
                      shownCleaner
                    />
                  )}
                />
              </FormElement>
            </>
          )}

          <button
            className='w-full mt-2'
            type='submit'
          >
            Хадгалах
          </button>
        </form>
      </Modal>
    )
  );
};

export default MassNotifSettings;
