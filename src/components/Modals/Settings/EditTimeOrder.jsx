'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, InputPrefix, Modal, Select } from '@/ui';
import { apiList, callGet, callPost } from '@/axios/api';
import { useMainContext } from '@/context/MainContext';

const schema = Yup.object({
  bankCode: Yup.string().required('Банкны нэрээ оруулна уу'),
  accountNumber: Yup.string().required('Дансны дугаараа оруулна уу'),
  accountName: Yup.string().required('Данс эзэмшигчийн нэрээ оруулна уу'),
  orderIntervalMin: Yup.string(),
  orderOpenDay: null,
  orderCloseDay: null,
  orderCloseHour: null,
  orderCloseMin: null,
  orderEditDay: null,
  orderEditHour: null,
  orderEditMin: null,
});

const EditTimeOrder = ({ data, open, setIsLoading, setOpen }) => {
  const { userInfo, fecthUserInfo, fetchUserStatus } = useMainContext();

  const [bankList, setBankList] = useState([]);
  const [timeIntervals, setTimeIntervals] = useState([]);

  const {
    formState: { errors },
    control,
    watch,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (open) {
      callGet(`${apiList.ref}filters=["parent_code","BANK"]`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;
          const _options = items.map((item) => ({
            value: item.code,
            label: item.name,
          }));

          setBankList(_options);
        }
      });

      callGet(`${apiList.ref}filters=["parentCode","INTERVAL_DURATION"]`).then(
        (res) => {
          if (res?.items?.length > 0) {
            setTimeIntervals(res.items);
          }
        }
      );

      let orderOpenDay = 30;
      let orderCloseMin = 30;
      let orderEditHour = 3;

      if (data?.orderOpenDay && parseInt(data?.orderOpenDay) > 0) {
        orderOpenDay = data.orderOpenDay;
      }

      if (data?.orderCloseMin && parseInt(data?.orderCloseMin) > 0) {
        orderCloseMin = data.orderCloseMin;
      }

      if (data?.orderEditHour && parseInt(data?.orderEditHour) > 0) {
        orderEditHour = data.orderEditHour;
      }

      delete data.isPrePayment;
      delete data.prePayment;

      reset({
        bankCode: userInfo.bankCode,
        accountNumber: userInfo.accountNumber,
        accountName: userInfo.accountName,
        ...data,
        orderIntervalMin: data?.orderIntervalMin
          ? data.orderIntervalMin
          : '15:00',
        orderOpenDay,
        orderCloseMin,
        orderEditHour,
      });
    } else {
      reset({});
    }
  }, [open, data, userInfo, reset]);

  const convertNumber = (e) => {
    const value = e.target.value;
    const convertedValue = parseFloat(value);

    return isNaN(convertedValue) ? 0 : convertedValue;
  };

  const onClose = () => {
    reset({});
    setOpen(false);
  };

  const saveOnSubmit = (values) => {
    setIsLoading(true);

    const DATA = { ...values, orderTimeInterval: values.orderIntervalMin };

    callPost(`${apiList.order}/conf/`, DATA).then((res) => {
      if (res?.status) {
        onClose();

        fetchUserStatus();
        fecthUserInfo();
      }

      setIsLoading(false);
    });
  };

  return (
    <Modal
      width={460}
      title='Цаг захиалга'
      open={open}
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <div className='flex flex-col gap-4.5'>
        <div>
          <p className='font-medium mb-1'>Банкны мэдээлэл</p>

          <div className='flex flex-col gap-3'>
            <FormElement
              label='Банкны нэр'
              message={errors.bankCode?.message}
            >
              <Controller
                name='bankCode'
                control={control}
                defaultValue={watch('bankCode')}
                render={({ field: { value, onChange } }) => (
                  <Select
                    options={bankList}
                    value={value > 0 ? value : ''}
                    onChange={(sel) => onChange(sel && sel.value)}
                  />
                )}
              />
            </FormElement>

            <FormElement
              label='Дансны дугаар'
              message={errors.accountNumber?.message}
            >
              <Controller
                name='accountNumber'
                control={control}
                defaultValue={watch('accountNumber') ?? ''}
                render={({ field }) => (
                  <input
                    className='w-full'
                    {...field}
                  />
                )}
              />
            </FormElement>

            <FormElement
              label='Данс эзэмшигчийн нэр'
              message={errors.accountName?.message}
            >
              <Controller
                name='accountName'
                control={control}
                defaultValue={watch('accountName') ?? ''}
                render={({ field }) => (
                  <input
                    className='w-full'
                    {...field}
                  />
                )}
              />
            </FormElement>
          </div>
        </div>

        <div>
          <div className='flex items-center gap-1 text-sm mb-1'>
            <b className='text-base font-medium'>Захиалгын үргэлжлэх хугацаа</b>
          </div>

          <FormElement hideAsterisk>
            <Controller
              name='orderIntervalMin'
              control={control}
              defaultValue={watch('orderIntervalMin')}
              render={({ field: { value, onChange } }) => (
                <div className='w-full grid grid-cols-3 gap-4.5 mt-1'>
                  {timeIntervals.map((interval) => (
                    <button
                      key={interval.code}
                      className={[
                        'normal_btn w-full',
                        value === interval.description
                          ? '!bg-primary !text-white'
                          : '',
                      ].join(' ')}
                      type='button'
                      onClick={() => onChange(interval.description)}
                    >
                      {interval.name}
                    </button>
                  ))}
                </div>
              )}
            />
          </FormElement>
        </div>

        <div>
          <div className='flex items-center gap-1 text-sm mb-1'>
            <b className='text-base font-medium'>Захиалга нээх хугацаа</b>
            /-н өмнө/
          </div>

          <FormElement hideAsterisk>
            <Controller
              name='orderOpenDay'
              control={control}
              defaultValue={watch('orderOpenDay')}
              render={({ field: { value, onChange } }) => (
                <InputPrefix
                  id='orderOpenDay'
                  placeholder='---'
                  after={<p className='whitespace-nowrap pr-1'>хоног</p>}
                  type='number'
                  value={value > 0 ? value : ''}
                  rounded
                  onChange={(e) => onChange(convertNumber(e))}
                />
              )}
            />
          </FormElement>
        </div>

        <div>
          <div className='flex items-center gap-1 text-sm mb-1'>
            <b className='text-base font-medium'>Захиалга хаах хугацаа</b>
            /-н өмнө/
          </div>

          <div className='grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2'>
            <span className='col-span-2 md:col-span-1'>
              <FormElement hideAsterisk>
                <Controller
                  name='orderCloseDay'
                  control={control}
                  defaultValue={watch('orderCloseDay')}
                  render={({ field: { value, onChange } }) => (
                    <InputPrefix
                      id='orderCloseDay'
                      placeholder='---'
                      after={<p className='whitespace-nowrap pr-1'>хоног</p>}
                      type='number'
                      value={value > 0 ? value : ''}
                      rounded
                      onChange={(e) => onChange(convertNumber(e))}
                    />
                  )}
                />
              </FormElement>
            </span>

            <FormElement hideAsterisk>
              <Controller
                name='orderCloseHour'
                control={control}
                defaultValue={watch('orderCloseHour')}
                render={({ field: { value, onChange } }) => (
                  <InputPrefix
                    id='orderCloseHour'
                    placeholder='---'
                    after={<p className='whitespace-nowrap pr-1'>цаг</p>}
                    type='number'
                    value={value > 0 ? value : ''}
                    rounded
                    onChange={(e) => onChange(convertNumber(e))}
                  />
                )}
              />
            </FormElement>

            <FormElement hideAsterisk>
              <Controller
                name='orderCloseMin'
                control={control}
                defaultValue={watch('orderCloseMin')}
                render={({ field: { value, onChange } }) => (
                  <InputPrefix
                    id='orderCloseMin'
                    placeholder='---'
                    after={<p className='whitespace-nowrap pr-1'>минут</p>}
                    type='number'
                    value={value > 0 ? value : ''}
                    rounded
                    onChange={(e) => onChange(convertNumber(e))}
                  />
                )}
              />
            </FormElement>
          </div>
        </div>

        <div>
          <div className='flex flex-wrap items-center gap-1 text-sm mb-1'>
            <b className='text-base font-medium whitespace-nowrap'>
              Захиалга өөрчлөх боломжит хугацаа
            </b>
            <p className='whitespace-nowrap'>/-н өмнө/</p>
          </div>

          <div className='grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2'>
            <span className='col-span-2 md:col-span-1'>
              <FormElement hideAsterisk>
                <Controller
                  name='orderEditDay'
                  control={control}
                  defaultValue={watch('orderEditDay')}
                  render={({ field: { value, onChange } }) => (
                    <InputPrefix
                      id='orderEditDay'
                      placeholder='---'
                      after={<p className='whitespace-nowrap pr-1'>хоног</p>}
                      type='number'
                      value={value > 0 ? value : ''}
                      rounded
                      onChange={(e) => onChange(convertNumber(e))}
                    />
                  )}
                />
              </FormElement>
            </span>

            <FormElement hideAsterisk>
              <Controller
                name='orderEditHour'
                control={control}
                defaultValue={watch('orderEditHour')}
                render={({ field: { value, onChange } }) => (
                  <InputPrefix
                    id='orderEditHour'
                    placeholder='---'
                    after={<p className='whitespace-nowrap pr-1'>цаг</p>}
                    type='number'
                    value={value > 0 ? value : ''}
                    rounded
                    onChange={(e) => onChange(convertNumber(e))}
                  />
                )}
              />
            </FormElement>

            <FormElement hideAsterisk>
              <Controller
                name='orderEditMin'
                control={control}
                defaultValue={watch('orderEditMin')}
                render={({ field: { value, onChange } }) => (
                  <InputPrefix
                    id='orderEditMin'
                    placeholder='---'
                    after={<p className='whitespace-nowrap pr-1'>минут</p>}
                    type='number'
                    value={value > 0 ? value : ''}
                    rounded
                    onChange={(e) => onChange(convertNumber(e))}
                  />
                )}
              />
            </FormElement>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default EditTimeOrder;
