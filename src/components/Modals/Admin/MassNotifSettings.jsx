'use client';

import { useEffect, useState } from 'react';
import moment from 'moment';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { DatePicker, FormElement, Modal, RadioButton, Select } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { dateFormats } from '@/lib/constants';
import { apiList, callGet, callPost } from '@/axios/api';

const MassNotifSettings = ({ data, type, open, setOpen }) => {
  const { setReload } = useMainContext();

  const [isMounted, setIsMounted] = useState(false);
  const [info, setInfo] = useState();
  const [userOptions, setUserOptions] = useState([]);
  const [isTime, setIsTime] = useState('');

  const schema = Yup.object({
    user: Yup.string().required('Харилцагчаа оруулна уу'),
    number: Yup.string().required('Илгээх эрхийн тоогоо оруулна уу'),
    is_time: Yup.string().required('Хоосон байна'),

    start_date:
      isTime === 'yes'
        ? Yup.string().required('Эхлэх хугацаагаа оруулна уу')
        : '',
    end_date:
      isTime === 'yes'
        ? Yup.string().required('Дуусах хугацаагаа оруулна уу')
        : '',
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
        isTime: data.startDate && data.endDate ? 'yes' : 'no',
        startDate: data?.startDate || null,
        endDate: data?.endDate || null,
      };

      setInfo(_info);
      setIsTime(_info.isTime);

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
  }, [open, data]);

  const isTimeOnChange = (e, onChange) => {
    onChange(e.target.value);
    setIsTime(e.target.value);

    if (e.target.value !== 'yes') {
      setValue('start_date', '');
      setValue('end_date', '');
    }
  };

  const onClose = () => {
    setOpen(false);
    reset();
  };

  const saveOnSubmit = () => {
    setReload(true);

    const userId = String(getValues('user')).split(',')[0];

    let DATA;
    DATA = {
      userId,
      number: parseInt(getValues('number')),
      startDate:
        isTime == 'yes'
          ? moment(new Date(getValues('start_date'))).format(
              dateFormats.WITHOUT_TIME
            )
          : '',
      endDate:
        isTime === 'yes'
          ? moment(new Date(getValues('end_date'))).format(
              dateFormats.WITHOUT_TIME
            )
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
        title={`Эрх ${type}`}
        open={open}
        enableForm
        onOK={handleSubmit(saveOnSubmit)}
        onClose={onClose}
      >
        <FormElement
          label='Харилцагч'
          message={errors.user?.message}
        >
          <Controller
            name='user'
            control={control}
            defaultValue={info && info.user}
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
            defaultValue={info && info.number}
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
            defaultValue={info && info.isTime}
            render={({ field: { onChange, value } }) => (
              <div className='flex gap-4'>
                <RadioButton
                  id='yes'
                  name='is_time'
                  label='Тийм'
                  value='yes'
                  defaultChecked={value === 'yes'}
                  onChange={(e) => isTimeOnChange(e, onChange)}
                />

                <RadioButton
                  id='no'
                  name='is_time'
                  label='Үгүй'
                  value='no'
                  defaultChecked={value === 'no'}
                  onChange={(e) => isTimeOnChange(e, onChange)}
                />
              </div>
            )}
          />
        </FormElement>

        {getValues('is_time') === 'yes' && (
          <>
            <FormElement
              label='Илгээх боломжит хугацаа (эхлэх)'
              message={errors.start_date?.message}
            >
              <Controller
                name='start_date'
                control={control}
                defaultValue={info?.startDate ? new Date(info.startDate) : null}
                render={({ field: { onChange, value } }) => (
                  <DatePicker
                    value={value}
                    alert={errors.start_date}
                    onChange={onChange}
                    shownCleaner
                  />
                )}
              />
            </FormElement>

            <FormElement
              label='Илгээх боломжит хугацаа (дуусах)'
              message={errors.end_date?.message}
            >
              <Controller
                name='end_date'
                control={control}
                defaultValue={info?.endDate ? new Date(info.endDate) : null}
                render={({ field: { onChange, value } }) => (
                  <DatePicker
                    value={value}
                    alert={errors.end_date}
                    onChange={onChange}
                    shownCleaner
                  />
                )}
              />
            </FormElement>
          </>
        )}
      </Modal>
    )
  );
};

export default MassNotifSettings;
