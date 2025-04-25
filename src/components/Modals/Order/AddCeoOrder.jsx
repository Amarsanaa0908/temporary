'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { onlyNumberRegex } from '@/lib/regex';
import { DatePicker, Drawer, FormElement, Select } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { useOrderContext } from '@/context/OrderContext';
import { apiList, callGet, callPost } from '@/axios/api';
import TimesRow from './ActionDrawer/TimesRow';

const schema = Yup.object({
  phoneNumber: Yup.string()
    .required('Захиалагчийн утасаа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  // services: Yup.lazy((value) =>
  //   Array.isArray(value)
  //     ? Yup.array()
  //         .min(1, 'Ядаж нэг үйлчилгээг сонгоно уу')
  //         .required('Үйлчилгээгээ сонгоно уу')
  //     : Yup.string().required('Үйлчилгээгээ сонгоно уу')
  // ),
  startDate: Yup.string().required('Захиалгын огноогоо сонгоно уу'),
  // orderTime: Yup.string().required('Эхлэх цагаа сонгоно уу'),
});

const AddCeoOrder = ({ open, onClose }) => {
  const { userInfo } = useMainContext();
  const { isLoading, orderID, setIsLoading } = useOrderContext();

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
      const { userId } = userInfo;

      setUserID(userId);

      callGet(
        `${apiList.service}/employee?filters=[["employeeId","${userId}"]]`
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
    }
  }, [open, userInfo]);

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
        dateFormats.WITHOUT_TIME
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
            defaultValue={watch('phoneNumber')}
            render={({ field }) => (
              <input
                className={[
                  'no_arrow w-full',
                  errors.phoneNumber ? 'alert_input' : '',
                ].join(' ')}
                {...field}
                value={field.value ?? ''}
                type='number'
              />
            )}
          />
        </FormElement>

        <FormElement
          label='Үйлчилгээ'
          message={errors.services?.message}
        >
          <Controller
            name='services'
            control={control}
            defaultValue={watch('services')}
            render={({ field: { onChange, value } }) => {
              const getValue = (values) =>
                values?.length > 0
                  ? services.filter((service) => values.includes(service.value))
                  : [];

              const getObjValue = (selected) =>
                selected.map((item) => item.value);

              return (
                <span className='w-full'>
                  <Select
                    options={services}
                    value={getValue(value)}
                    alert={errors.services}
                    multiple
                    onChange={(sel) => onChange(getObjValue(sel))}
                  />
                </span>
              );
            }}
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
            render={({ field: { onChange, value } }) => (
              <DatePicker
                value={value ? new Date(value) : null}
                minDate={new Date()}
                alert={errors.startDate}
                onChange={(date) => onChange(new Date(date))}
              />
            )}
          />
        </FormElement>

        {userID && watch('services') && watch('startDate') && (
          <TimesRow
            orderID={orderID}
            employeeID={userID}
            services={getValues('services')}
            startDate={getValues('startDate')}
            selectedTime={getValues('orderTime')}
            control={control}
            watch={watch}
            errors={errors}
            setError={setError}
            chooseTimeHandler={chooseTimeHandler}
          />
        )}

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

export default AddCeoOrder;
