'use client';

import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { TbAlertTriangleFilled } from 'react-icons/tb';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { getIfEmpty } from '@/lib/helper';
import { onlyNumberRegex } from '@/lib/regex';
import { Collapse, DatePicker, Drawer, FormElement, Photo, Select } from '@/ui';
import { apiList, callGet, callPatch, callPost } from '@/axios/api';
import TimesRow from './TimesRow';
import BServiceEmpSelect from './BServiceEmpSelect';

const schema = (type, serviceType) =>
  Yup.object().shape({
    customerPhoneNumber: Yup.string()
      .required('Захиалагчийн утасаа оруулна уу')
      .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
    serviceType: Yup.string().required('Үйлчилгээний төрөлөө сонгоно уу'),
    employeeId:
      serviceType === 'bundle'
        ? null
        : Yup.string().required('Ажилтнаа сонгоно уу'),
    services:
      serviceType === 'bundle'
        ? null
        : Yup.array().required('Үйлчилгээгээ сонгоно уу'),
    bundle:
      serviceType === 'bundle'
        ? Yup.string().required('Багцаа сонгоно уу')
        : null,
    startDate: Yup.string().required('Захиалгын огноогоо сонгоно уу'),
    orderTime:
      serviceType === 'bundle'
        ? null
        : Yup.string().required('Эхлэх цагаа сонгоно уу'),
    reason:
      type === 'canceling'
        ? Yup.string().required('Цуцлах шалтгаанаа оруулна уу')
        : null,
  });

const ActionDrawer = ({
  open,
  isLoading,
  orderID,
  gridData,
  employees = [],
  type,
  setIsLoading,
  onClose,
}) => {
  const [reasons, setReasons] = useState([]);
  const [serviceType, setServiceType] = useState('');
  const [services, setServices] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [bundles, setBundles] = useState([]);
  const [bundleServices, setBundleServices] = useState([]);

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
    resolver: yupResolver(schema(type, serviceType)),
  });

  const getDatas = useCallback(() => {
    if (open) {
      if (orderID) {
        callGet(`${apiList.order}/list?filters=[["id","${orderID}"]]`).then(
          (res) => {
            if (res?.items) {
              const _data = res.items[0];

              setSelectedEmployee(_data.employeeId);

              reset({
                ..._data,
                services: _data.services.map((item) => item.id),
                startDate: moment(_data.since),
                orderTime: moment(_data.since),
              });
            }
          }
        );
      }

      if (gridData) {
        setSelectedEmployee(gridData.employeeId);
        reset(gridData);
      }
    } else {
      reset({});
    }
  }, [orderID, gridData, open]);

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
    if (open) {
      if (serviceType === 'normal' && selectedEmployee) {
        callGet(
          `${apiList.service}/employee?filters=[["employeeId","${selectedEmployee}"]]`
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

      if (serviceType === 'bundle') {
        function settingBundleServices(services) {
          let _services = [];

          if (services?.length > 0) {
            _services = services.map((service) => {
              return {
                ...service,
                employeeList: [],
                chosenEmployee: {},
                chosenTime: '',
                alert: '',
              };
            });
          }

          return _services;
        }

        callGet(`${apiList.service}/bundle`).then((res) => {
          if (res?.items?.length > 0) {
            const { items } = res;
            const _options = items.map((item) => ({
              value: item.id,
              label: item.name,
              services: settingBundleServices(item.services),
            }));

            setBundles(_options);
          }
        });
      }
    }
  }, [open, serviceType, selectedEmployee]);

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

  const serviceTypeOnChange = (value, onChange) => {
    if (value === 'bundle') {
      setValue('employeeId', '');
      setValue('services', '');
      setValue('orderTime', '');
    }

    if (value === 'normal') {
      setValue('bundle', '');
      setBundleServices([]);
    }

    onChange(value);
    setServiceType(value);
  };

  const onChangeHandler = (name, value, onChange) => {
    onChange(value);

    if (name === 'employeeId') {
      setSelectedEmployee(value);

      setValue('services', []);
      setValue('startDate', null);
    } else if (name === 'startDate') {
      onChange(new Date(value));
    }
  };

  const getBServiceAlert = (name) => `"${name}" үйлчилгээг бүрэн бөглөнө үү`;

  const bundleServicesOnChange = (changeType, service, value) => {
    if (changeType === 'employee') {
      setBundleServices((prev) =>
        prev.map((item) => {
          if (item.id === service.id) {
            return {
              ...item,
              chosenEmployee: {
                avatar: '',
                ...value,
              },
              alert:
                value && service.chosenTime
                  ? ''
                  : getBServiceAlert(service.name),
            };
          } else {
            return item;
          }
        })
      );
    }

    if (changeType === 'time') {
      setBundleServices((prev) =>
        prev.map((item) => {
          if (item.id === service.id) {
            return {
              ...item,
              chosenTime: value,
              alert:
                value && service.chosenEmployee?.id
                  ? ''
                  : getBServiceAlert(service.name),
            };
          } else {
            return item;
          }
        })
      );
    }
  };

  const chooseTimeHandler = (value) => {
    setValue('orderTime', value);
    setError('orderTime');
  };

  const onCloseHandler = () => {
    reset({});
    setServiceType('');
    setBundleServices([]);

    onClose();
  };

  const saveHandler = () => {
    const savingDate =
      moment(getValues('startDate')).format(dateFormats.WITHOUT_TIME) +
      ' ' +
      getValues('orderTime');

    const DATA = {
      employeeId: getValues('employeeId'),
      phoneNumber: getValues('customerPhoneNumber'),
      serviceIds: getValues('services'),
      startDate: getValues('startDate')
        ? savingDate
        : moment(getValues('startDate')).format(dateFormats.WITH_TIME),
    };

    orderID && (DATA.id = orderID);

    if (serviceType === 'bundle') {
      const servicesFilled = bundleServices.every(
        (service) => service.chosenEmployee?.id && service.chosenTime
      );

      if (servicesFilled) {
        alert('DONE');
      } else {
        setBundleServices((prev) =>
          prev.map((item) => ({
            ...item,
            alert:
              item.chosenEmployee?.id && item.chosenTime
                ? ''
                : getBServiceAlert(item.name),
          }))
        );
      }
    }

    if (serviceType === 'normal') {
      setIsLoading(true);

      callPost(`${apiList.order}/`, DATA).then((res) => {
        if (res?.status) {
          onCloseHandler();
        }

        setIsLoading(false);
      });
    }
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

  const renderTimes = () => {
    if (gridData) {
      return (
        <div>
          <span className='flex gap-[2px]'>
            <p className='text-sm'>Эхлэх цаг</p>
            <span className='text-red-500 leading-snug mr-[2px]'>*</span>
          </span>

          <div className='w-full grid grid-cols-3'>
            <p className='h-[34px] grid place-content-center border border-primary rounded-lg'>
              {gridData.orderTime}
            </p>
          </div>
        </div>
      );
    }

    if (
      type !== 'canceling' &&
      watch('employeeId') &&
      watch('services') &&
      watch('startDate')
    ) {
      return (
        <TimesRow
          orderID={orderID}
          employeeID={getValues('employeeId')}
          services={getValues('services')}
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
      title={getTitle()}
      open={open}
      onClose={onCloseHandler}
    >
      <form
        className='sm:w-[480px]'
        onSubmit={handleSubmit(
          type === 'canceling' ? cancelingHandler : saveHandler
        )}
      >
        <div className='flex flex-col gap-3 '>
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
                  className={[
                    'no_arrow w-full',
                    errors.customerPhoneNumber ? 'alert_input' : '',
                  ].join(' ')}
                  {...field}
                  value={field.value ?? ''}
                  type='number'
                  disabled={type === 'canceling'}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Үйлчилгээний төрөл'
            message={errors.serviceType?.message}
          >
            <Controller
              name='serviceType'
              control={control}
              defaultValue={watch('serviceType')}
              render={({ field: { onChange, value } }) => (
                <span className='w-full'>
                  <Select
                    options={[
                      { value: 'normal', label: 'Үйлчилгээ' },
                      { value: 'bundle', label: 'Багц үйлчилгээ' },
                    ]}
                    value={value}
                    alert={errors.serviceType}
                    onChange={(sel) =>
                      serviceTypeOnChange(sel && sel.value, onChange)
                    }
                  />
                </span>
              )}
            />
          </FormElement>

          {serviceType === 'normal' && (
            <>
              <FormElement
                label='Ажилтан'
                message={errors.employeeId?.message}
              >
                <Controller
                  name='employeeId'
                  control={control}
                  defaultValue={watch('employeeId')}
                  render={({ field: { onChange, value } }) => (
                    <span className='w-full'>
                      <Select
                        options={getEmployeeOptions()}
                        value={value}
                        alert={errors.employeeId}
                        disabled={type === 'canceling'}
                        onChange={(sel) =>
                          onChangeHandler(
                            'employeeId',
                            sel && sel.value,
                            onChange
                          )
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
                  render={({ field: { onChange, value } }) => {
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
                          disabled={
                            type === 'canceling' || !watch('employeeId')
                          }
                          multiple
                          onChange={(selected) =>
                            onChangeHandler(
                              'services',
                              getObjValue(selected),
                              onChange
                            )
                          }
                        />
                      </span>
                    );
                  }}
                />
              </FormElement>
            </>
          )}

          {serviceType === 'bundle' && (
            <FormElement
              label='Багц'
              message={errors.bundle?.message}
            >
              <Controller
                name='bundle'
                control={control}
                defaultValue={watch('bundle')}
                render={({ field: { onChange, value } }) => (
                  <span className='w-full'>
                    <Select
                      options={bundles}
                      value={value}
                      alert={errors.bundle}
                      onChange={(sel) => {
                        onChange(sel && sel.value);
                        setBundleServices(sel ? sel.services : []);
                      }}
                    />
                  </span>
                )}
              />
            </FormElement>
          )}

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
                  disabled={type === 'canceling'}
                  onChange={(date) =>
                    onChangeHandler('startDate', date, onChange)
                  }
                />
              )}
            />
          </FormElement>

          {bundleServices?.length > 0 && (
            <FormElement label='Багцад дагалдах үйлчилгээнүүд'>
              <ul className='w-full flex flex-col gap-2'>
                {bundleServices?.map((service, idx) => (
                  <li
                    key={service.id}
                    className='flex flex-col items-end'
                  >
                    <div
                      className={[
                        'w-full border rounded-md px-2 py-[2px]',
                        service.alert ? 'border-red-500/60' : '',
                      ].join(' ')}
                    >
                      <Collapse
                        title={
                          <div className='w-full flex justify-between'>
                            <p>
                              {idx + 1}. {service.name}
                            </p>

                            <span className='flex items-center gap-1'>
                              {service.chosenEmployee?.name &&
                              service.chosenTime ? (
                                <p className='text-sm text-primary'>
                                  {service.chosenEmployee.name} (
                                  {service.chosenTime})
                                </p>
                              ) : (
                                <TbAlertTriangleFilled
                                  color={service?.alert ? 'IndianRed' : 'gray'}
                                  size={18}
                                />
                              )}
                            </span>
                          </div>
                        }
                      >
                        <div className='flex flex-col gap-3'>
                          <FormElement label='Ажилтан'>
                            <span className='w-full'>
                              <BServiceEmpSelect
                                serviceID={service.id}
                                value={service.chosenEmployee.employeeId}
                                onChange={(sel) =>
                                  bundleServicesOnChange(
                                    'employee',
                                    service,
                                    sel.data
                                  )
                                }
                              />
                            </span>
                          </FormElement>

                          <FormElement label='Эхлэх цаг'>
                            <div className='w-full grid grid-cols-3 gap-3 mt-1'>
                              {[...Array(8)].map((_, idx) => (
                                <button
                                  key={idx}
                                  className={[
                                    'normal_btn w-full text-dark',
                                    service.chosenTime ===
                                    `${String(idx).padStart(2, '0')}:00`
                                      ? '!bg-primary !text-white'
                                      : '',
                                  ].join(' ')}
                                  type='button'
                                  onClick={() =>
                                    bundleServicesOnChange(
                                      'time',
                                      service,
                                      `${String(idx).padStart(2, '0')}:00`
                                    )
                                  }
                                >
                                  {String(idx).padStart(2, '0')}:00
                                </button>
                              ))}
                            </div>
                          </FormElement>
                        </div>
                      </Collapse>
                    </div>

                    {service?.alert && (
                      <p className='text-red-500 text-sm'>{service.alert}</p>
                    )}
                  </li>
                ))}
              </ul>
            </FormElement>
          )}

          {renderTimes()}

          {type === 'canceling' && (
            <FormElement
              label='Цуцалж буй шалтгаан'
              message={errors.reason?.message}
            >
              <Controller
                name='reason'
                control={control}
                defaultValue={watch('reason')}
                render={({ field: { onChange, value } }) => (
                  <span className='w-full'>
                    <Select
                      options={reasons}
                      value={value}
                      alert={errors.reason}
                      onChange={(sel) =>
                        onChangeHandler('reason', sel && sel.value, onChange)
                      }
                    />
                  </span>
                )}
              />
            </FormElement>
          )}
        </div>

        <div className='bg-red-100 border border-red-400 rounded-xl p-4.5 my-4.5'>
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
