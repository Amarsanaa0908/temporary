'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { onlyNumberRegex } from '@/lib/regex';
import { phoneOnChange } from '@/lib/helper';
import { DatePicker, Drawer, FormElement, Notification, Select } from '@/ui';
import { useOrderContext } from '@/context/OrderContext';
import { apiList, callGet, callPost } from '@/axios/api';
import TimesRow from './TimesRow';

const schema = Yup.object({
  phoneNumber: Yup.string()
    .required('Захиалагчийн утасаа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  serviceId: Yup.lazy((value) =>
    Array.isArray(value)
      ? Yup.array()
          .min(1, 'Ядаж нэг үйлчилгээг сонгоно уу')
          .required('Үйлчилгээгээ сонгоно уу')
      : Yup.string().required('Үйлчилгээгээ сонгоно уу')
  ),
  startDate: Yup.string().required('Захиалгын огноогоо сонгоно уу'),
  orderTime: Yup.string().required('Эхлэх цагаа сонгоно уу'),
});

const AddCeoMeet = ({ open, onClose }) => {
  const {
    states: { isLoading, orderID, planbyCellData },
    setters: { setIsLoading, setPlanbyCellData },
  } = useOrderContext();

  const [userID, setUserID] = useState('');
  const [services, setServices] = useState([]);

  const {
    formState: { errors },
    control,
    watch,
    getValues,
    reset,
    setValue,
    setError,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (open) {
      callGet(`${apiList.ceo}/employee`).then((res) => {
        if (res?.status) {
          const user_id = res.data;
          setUserID(user_id);

          callGet(
            `${apiList.service}/employee?filters=[["employeeId","${user_id}"]]`
          ).then((res) => {
            if (res?.items?.length > 0) {
              const { items } = res;
              const _options = items.map((item) => ({
                value: item.id,
                label: item.name,
              }));

              setServices(_options);
            }
          });
        } else {
          console.error('User not found');

          Notification.error({ desc: 'Та дахин оролдоно уу!' });
          onCloseHandler();
        }
      });

      if (planbyCellData) {
        reset(planbyCellData);
      }
    } else {
      setPlanbyCellData();
      reset({});
    }
  }, [open, planbyCellData]);

  const chooseTimeHandler = (value) => {
    setValue('orderTime', value);
    setError('orderTime');
  };

  const onCloseHandler = () => {
    reset({});

    onClose();
  };

  const saveHandler = (values) => {
    const DATA = {
      ...values,
      startDate: moment(new Date(values.startDate)).format(
        `YYYY-MM-DD ${values.orderTime}`
      ),
    };

    setIsLoading(true);

    callPost(`${apiList.ceo}/`, DATA).then((res) => {
      if (res?.status) {
        onCloseHandler();
      }

      setIsLoading(false);
    });
  };

  const renderTimes = () => {
    if (planbyCellData) {
      return (
        <FormElement label='Эхлэх цаг'>
          <div className='w-full grid grid-cols-3'>
            <p className='cursor-pointer h-[34px] grid place-content-center bg-primary text-white rounded-lg'>
              {planbyCellData.orderTime}
            </p>
          </div>
        </FormElement>
      );
    }

    if (userID && watch('serviceId') && watch('startDate')) {
      return (
        <TimesRow
          orderID={orderID}
          employeeID={userID}
          services={[getValues('serviceId')]}
          startDate={getValues('startDate')}
          selectedTime={getValues('orderTime')}
          control={control}
          watch={watch}
          errors={errors}
          setError={setError}
          chooseTimeHandler={chooseTimeHandler}
        />
      );
    }
  };

  return (
    <Drawer
      title={`Захиалга ${orderID ? 'засах' : 'нэмэх'}`}
      open={open}
      onClose={onCloseHandler}
    >
      <form
        className='sm:w-[480px] flex flex-col gap-3'
        onSubmit={handleSubmit(saveHandler)}
      >
        <FormElement
          label='Захиалагчийн утас'
          message={errors.phoneNumber?.message}
        >
          <Controller
            name='phoneNumber'
            control={control}
            defaultValue={watch('phoneNumber') ?? ''}
            render={({ field: { value, onChange } }) => (
              <input
                className={[
                  'w-full',
                  errors.phoneNumber ? 'alert_input' : '',
                ].join(' ')}
                value={value}
                onChange={(e) => phoneOnChange(e, onChange)}
              />
            )}
          />
        </FormElement>

        <FormElement
          label='Үйлчилгээ'
          message={errors.serviceId?.message}
        >
          <Controller
            name='serviceId'
            control={control}
            defaultValue={watch('serviceId')}
            render={({ field: { value, onChange } }) => (
              <span className='w-full'>
                <Select
                  options={services}
                  value={value}
                  alert={errors.serviceId}
                  onChange={(sel) => onChange(sel && sel.value)}
                />
              </span>
            )}
          />
        </FormElement>

        <FormElement
          label='Захиалгын огноо'
          message={errors.startDate?.message}
        >
          <Controller
            name='startDate'
            control={control}
            defaultValue={watch('startDate')}
            render={({ field: { value, onChange } }) => (
              <DatePicker
                value={value ? new Date(value) : null}
                minDate={new Date()}
                alert={errors.startDate}
                onChange={(date) => onChange(new Date(date))}
              />
            )}
          />
        </FormElement>

        {renderTimes()}

        <button
          className='w-full mt-2'
          disabled={isLoading}
          type='submit'
        >
          {(() => {
            if (isLoading) {
              return <span className='load_spinner w-4' />;
            }

            return orderID ? 'Хадгалах' : 'Захиалга нэмэх';
          })()}
        </button>
      </form>
    </Drawer>
  );
};

export default AddCeoMeet;
