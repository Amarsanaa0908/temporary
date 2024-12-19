'use client';

import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { getIfEmpty } from '@/lib/helper';
import { DatePicker, Drawer, FormElement, Photo, Select } from '@/ui';
import { apiList, callGet, callPatch, callPost } from '@/axios/api';
import TimesRow from './TimesRow';

const schema = (type) =>
  Yup.object().shape({
    customerPhoneNumber: Yup.string().required(
      'Захиалагчийн утасаа оруулна уу'
    ),
    employeeId: Yup.string().required('Ажилтнаа сонгоно уу'),
    services: Yup.array().required('Үйлчилгээгээ сонгоно уу'),
    startDate: Yup.string().required('Захиалгын огноогоо сонгоно уу'),
    orderTime: Yup.string().required('Эхлэх цагаа сонгоно уу'),
    reason:
      type === 'canceling'
        ? Yup.string().required('Цуцлах шалтгаанаа оруулна уу')
        : null,
  });

const ActionDrawer = ({
  open,
  isLoading,
  orderID,
  employees = [],
  type,
  setIsLoading,
  onClose,
}) => {
  const [reasons, setReasons] = useState([]);
  const [services, setServices] = useState([]);
  const [selectedEmpID, setSelectedEmpID] = useState('');
  const [selectedSerIDs, setSelectedSerIDs] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectTime, setSelectTime] = useState('');

  const {
    formState: { errors },
    control,
    watch,
    getValues,
    reset,
    setValue,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema(type)),
  });

  const getDatas = useCallback(() => {
    if (orderID && open) {
      callGet(`${apiList.order}/list?filters=[["id","${orderID}"]]`).then(
        (res) => {
          if (res?.items) {
            const _data = res.items[0];

            reset({
              ..._data,
              services: _data.services.map((item) => item.id),
              startDate: moment(_data.since),
              orderTime: moment(_data.since),
            });

            setSelectedEmpID(_data.employeeId);
            setSelectedSerIDs(_data.services.map((item) => item.id));
            setSelectedDate(moment(_data.since));
            setSelectTime(moment(_data.since).format('HH:mm'));
          }
        }
      );
    } else {
      reset({});

      setSelectedEmpID('');
      setSelectedSerIDs([]);
      setSelectedDate('');
      setSelectTime('');
    }
  }, [orderID, open]);

  useEffect(() => {
    getDatas();

    if (open && type === 'canceling') {
      callGet(
        `${apiList.ref}filters=["parent_code","ORDER_CANCEL_REASON"]`
      ).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;
          const _options = items.map((item) => ({
            value: item.code,
            label: item.name,
          }));

          setReasons(_options);
        }
      });
    }
  }, [getDatas, open, type]);

  useEffect(() => {
    if (open && selectedEmpID) {
      callGet(
        `${apiList.service}/employee?filters=[["employeeId","${selectedEmpID}"]]`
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
  }, [open, selectedEmpID]);

  const getTitle = () => {
    let title = 'Захиалга ';

    if (type === 'canceling') {
      title = title + 'цуцлах';
    } else {
      title = title + (orderID ? 'засах' : 'нэмэх');
    }

    return title;
  };

  const getEmployeeOptions = () => {
    if (employees?.length > 0) {
      const _employees = employees.filter((item) => item.id !== 'empty');
      const options = [];

      _employees.map((item) =>
        options.push({
          value: item.id,
          label: (
            <div className='flex items-center gap-2'>
              <Photo
                className='w-5 h-5'
                image={item?.profileImg}
                avatar
              />

              <p>{item?.nickname}</p>
            </div>
          ),
        })
      );

      return options;
    }
  };

  const onChangeHandler = (name, value) => {
    setValue(name, value);

    if (name === 'employeeId') {
      setSelectedEmpID(value);

      setValue('services', []);
      setSelectedSerIDs([]);
    } else if (name === 'services') {
      setSelectedSerIDs(value);
    } else if (name === 'startDate') {
      setSelectedDate(new Date(value));
    }
  };

  const chooseTimeHandler = (value) => {
    setValue('orderTime', value);
    setSelectTime(value);
  };

  const onCloseHandler = () => {
    reset({});

    setSelectedEmpID('');
    setSelectedSerIDs([]);
    setSelectedDate('');
    setSelectTime('');

    onClose();
  };

  const saveHandler = () => {
    setIsLoading(true);

    const savingDate =
      moment(selectedDate).format(dateFormats.WITHOUT_TIME) + ' ' + selectTime;

    const DATA = {
      employeeId: getValues('employeeId'),
      phoneNumber: getValues('customerPhoneNumber'),
      serviceIds: getValues('services'),
      startDate: selectedDate
        ? savingDate
        : moment(getValues('startDate')).format(dateFormats.WITH_TIME),
    };

    orderID && (DATA.id = orderID);

    callPost(`${apiList.order}/`, DATA).then((res) => {
      if (res?.status) {
        onCloseHandler();
      }
    });
  };

  const cancelingHandler = () => {
    setIsLoading(true);

    const DATA = {
      id: orderID,
      reasonCode: getValues('reason'),
    };

    callPatch(`${apiList.order}/`, DATA).then((res) => {
      if (res?.status) {
        onCloseHandler();
      }

      setIsLoading(false);
    });
  };

  return (
    <Drawer
      title={getTitle()}
      open={open}
      onClose={onClose}
    >
      <form
        className='sm:w-[480px]'
        onSubmit={handleSubmit(
          type === 'canceling' ? cancelingHandler : saveHandler
        )}
      >
        <div className='flex flex-col gap-3 sm:px-4.5'>
          {orderID && (
            <FormElement label='Захиалагчийн нэр'>
              <input
                className='w-full'
                value={watch('customerName') ?? getIfEmpty()}
                disabled
              />
            </FormElement>
          )}

          <FormElement
            label='Захиалагчийн утас'
            message={errors.customerPhoneNumber?.message}
          >
            <Controller
              name='customerPhoneNumber'
              control={control}
              defaultValue={watch('customerPhoneNumber')}
              render={({ field }) => (
                <input
                  className='no_arrow w-full'
                  {...field}
                  value={field.value ?? ''}
                  type='number'
                  disabled={type === 'canceling'}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Ажилтан'
            message={errors.employeeId?.message}
          >
            <Controller
              name='employeeId'
              control={control}
              defaultValue={watch('employeeId')}
              render={({ field: { value } }) => (
                <span className='w-full'>
                  <Select
                    options={getEmployeeOptions()}
                    value={value}
                    alert={errors.employeeId}
                    disabled={type === 'canceling'}
                    onChange={(sel) =>
                      onChangeHandler('employeeId', sel && sel.value)
                    }
                  />
                </span>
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
              render={({ field: { value } }) => {
                const getValue = (values) =>
                  values?.length > 0
                    ? services.filter((service) =>
                        values.includes(service.value)
                      )
                    : [];

                const getObjValue = (selected) =>
                  selected.map((item) => item.value);

                return (
                  <span className='w-full'>
                    <Select
                      options={services}
                      value={getValue(value)}
                      alert={errors.services}
                      disabled={type === 'canceling' || !selectedEmpID}
                      multiple
                      onChange={(selected) =>
                        onChangeHandler('services', getObjValue(selected))
                      }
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
              render={({ field: { value } }) => (
                <DatePicker
                  value={value ? new Date(value) : null}
                  alert={errors.startDate}
                  disabled={type === 'canceling'}
                  onChange={(date) => onChangeHandler('startDate', date)}
                />
              )}
            />
          </FormElement>

          {type !== 'canceling' &&
            selectedEmpID &&
            selectedSerIDs &&
            selectedDate && (
              <TimesRow
                orderID={orderID}
                employeeID={selectedEmpID}
                services={selectedSerIDs}
                startDate={selectedDate}
                selectTime={selectTime}
                control={control}
                watch={watch}
                errors={errors}
                chooseTimeHandler={chooseTimeHandler}
              />
            )}

          {type === 'canceling' && (
            <FormElement
              label='Цуцалж буй шалтгаан'
              message={errors.reason?.message}
            >
              <Controller
                name='reason'
                control={control}
                defaultValue={watch('reason')}
                render={({ field: { value } }) => (
                  <span className='w-full'>
                    <Select
                      options={reasons}
                      value={value}
                      alert={errors.reason}
                      onChange={(sel) =>
                        onChangeHandler('reason', sel && sel.value)
                      }
                    />
                  </span>
                )}
              />
            </FormElement>
          )}
        </div>

        <div className='bg-red-100 border-2 border-red-400 rounded-xl p-4.5 my-4.5'>
          <b className='text-red-500'>Анхааруулга</b>

          <span>
            <p>Та захиалгыг өөрчлөхдөө итгэлтэй байна уу?</p>

            <ul className='flex flex-col gap-2 text-sm mt-2'>
              <li>
                Захиалагчийн хүсэлтээр эсвэл захиалагч зөвшөөрсний үндсэн дээр
                захиалгыг өөрчилнө үү.
              </li>

              <li>
                Захиалга өөрчилснөөс үүдэн гарах аливаа эрсдэлийг манай
                байгууллага болон платформ хариуцахгүй болохыг анхаарна уу.
              </li>
            </ul>
          </span>
        </div>

        {type === 'canceling' ? (
          <button
            className='normal_btn w-full bg-red-500 border-red-500 text-white hover:bg-red-500 hover:border-red-600 hover:text-white'
            type='submit'
          >
            Захиалга цуцлах
          </button>
        ) : (
          <button
            className='w-full'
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
        )}
      </form>
    </Drawer>
  );
};

export default ActionDrawer;
