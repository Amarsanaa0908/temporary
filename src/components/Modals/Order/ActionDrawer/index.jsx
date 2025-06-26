'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { TbAlertTriangleFilled } from 'react-icons/tb';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { getIfEmpty } from '@/lib/helper';
import { onlyNumberRegex } from '@/lib/regex';
import { Collapse, DatePicker, Drawer, FormElement, Photo, Select } from '@/ui';
import { apiList, callGet, callPost } from '@/axios/api';
import BServiceEmpSelect from './BServiceEmpSelect';
import TimesRow from './TimesRow';

const schema = (serviceType) => {
  let shape = {
    customerPhoneNumber: Yup.string()
      .required('Захиалагчийн утасаа оруулна уу')
      .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
    serviceType: Yup.string().required('Үйлчилгээний төрөлөө сонгоно уу'),
    startDate: Yup.string().required('Захиалгын огноогоо сонгоно уу'),
  };

  if (serviceType === 'bundle') {
    shape.bundle = Yup.string().required('Багцаа сонгоно уу');
  } else {
    shape.employeeId = Yup.string().required('Ажилтнаа сонгоно уу');
    shape.services = Yup.lazy((value) =>
      Array.isArray(value)
        ? Yup.array()
            .min(1, 'Ядаж нэг үйлчилгээг сонгоно уу')
            .required('Үйлчилгээгээ сонгоно уу')
        : Yup.string().required('Үйлчилгээгээ сонгоно уу')
    );
    shape.orderTime = Yup.string().required('Эхлэх цагаа сонгоно уу');
  }

  return Yup.object().shape(shape);
};

const ActionDrawer = ({
  isLoading,
  employees,
  orderID,
  open,
  planbyCellData,
  setIsLoading,
  onClose,
}) => {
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
    resolver: yupResolver(schema(serviceType)),
  });

  useEffect(() => {
    if (open) {
      if (orderID) {
        callGet(`${apiList.order}/list?filters=[["id","${orderID}"]]`).then(
          (res) => {
            if (res?.items) {
              const _data = res.items[0];

              setServiceType(_data?.bundles ? 'bundle' : 'single');
              setSelectedEmployee(_data.employeeId);

              reset({
                ..._data,
                serviceType: _data?.bundles ? 'bundle' : 'single',
                services: _data.services.map((item) => item.id),
                startDate: moment(_data.since),
                orderTime: moment(_data.since),
              });
            }
          }
        );
      }

      if (planbyCellData) {
        reset({ ...planbyCellData, serviceType: 'single' });

        setServiceType('single');
        setSelectedEmployee(planbyCellData.employeeId);
      }
    } else {
      reset({});

      setServiceType('');
      setBundleServices([]);
    }
  }, [open, orderID, planbyCellData]);

  useEffect(() => {
    if (open) {
      if (serviceType === 'single' && selectedEmployee) {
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

    if (value === 'single') {
      setValue('bundle', '');
      setBundleServices([]);
    }

    onChange(value);
    setServiceType(value);
  };

  const bundleOnChange = (sel, onChange) => {
    onChange(sel && sel.value);

    let services = sel?.services ? sel.services : [];

    if (services.length > 0) {
      services = services.map((service) => ({
        ...service,
        opened: false,
      }));
    }

    setBundleServices(services);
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

  const bundleOpenCollapseOnChange = (service) => {
    setBundleServices((prev) =>
      prev.map((item) =>
        item.id === service.id ? { ...item, opened: !item.opened } : item
      )
    );
  };

  const bundleServicesOnChange = (changeType, service, value, index = 0) => {
    const nextIdx = index + 1;

    console.log('prev');

    if (changeType === 'employee') {
      setBundleServices((prev) =>
        prev.map((item) => {
          if (item.id === service.id) {
            if (prev[nextIdx]) {
              prev[nextIdx] = {
                ...prev[nextIdx],
                prevServiceID: prev[nextIdx].id,
              };
            }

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
            if (prev[nextIdx]) {
              prev[nextIdx] = {
                ...prev[nextIdx],
                prevChosenTime: value,
                filling: true,
              };
            }

            return {
              ...item,
              chosenTime: value,
              opened: false,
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
    console.log('VALUES', getValues());
    console.log('bundleServices', bundleServices);

    // let savingDate = moment(getValues('startDate')).format(
    //   dateFormats.WITHOUT_TIME
    // );

    // if (serviceType === 'single') {
    //   savingDate = savingDate + ' ' + getValues('orderTime');
    // }

    // const DATA = {
    //   phoneNumber: getValues('customerPhoneNumber'),
    //   startDate: getValues('startDate')
    //     ? savingDate
    //     : moment(getValues('startDate')).format(dateFormats.WITH_TIME),
    // };

    // if (serviceType === 'bundle') {
    //   const servicesFilled = bundleServices.every(
    //     (service) => service.chosenEmployee?.id && service.chosenTime
    //   );

    //   if (servicesFilled) {
    //     setIsLoading(true);

    //     DATA.bundleId = getValues('bundle');
    //     DATA.services = bundleServices.map((service) => ({
    //       employeeId: service.chosenEmployee.employeeId,
    //       serviceId: service.id,
    //       startTime: service.chosenTime,
    //     }));

    //     callPost(`${apiList.order}/bundle`, DATA).then((res) => {
    //       if (res?.status) {
    //         onCloseHandler();
    //       }
    //     });
    //   } else {
    //     setBundleServices((prev) =>
    //       prev.map((item) => ({
    //         ...item,
    //         alert:
    //           item.chosenEmployee?.id && item.chosenTime
    //             ? ''
    //             : getBServiceAlert(item.name),
    //       }))
    //     );
    //   }
    // }

    // if (serviceType === 'single') {
    //   setIsLoading(true);

    //   DATA.employeeId = getValues('employeeId');
    //   DATA.serviceIds = getValues('services');

    //   orderID && (DATA.id = orderID);

    //   callPost(`${apiList.order}/`, DATA).then((res) => {
    //     if (res?.status) {
    //       onCloseHandler();
    //     }
    //   });
    // }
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

    if (watch('employeeId') && watch('services') && watch('startDate')) {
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
      title={`Захиалга ${orderID ? 'засах' : 'нэмэх'}`}
      open={open}
      onClose={onCloseHandler}
    >
      <form
        className='sm:w-[480px] flex flex-col gap-3'
        onSubmit={handleSubmit(saveHandler)}
      >
        {watch('customerName') && (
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
            render={({ field: { value, onChange } }) => (
              <span className='w-full'>
                <Select
                  options={[
                    { value: 'single', label: 'Дан үйлчилгээ' },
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

        {serviceType === 'single' && (
          <>
            <FormElement
              label='Ажилтан'
              message={errors.employeeId?.message}
            >
              <Controller
                name='employeeId'
                control={control}
                defaultValue={watch('employeeId')}
                render={({ field: { value, onChange } }) => (
                  <span className='w-full'>
                    <Select
                      options={getEmployeeOptions()}
                      value={value}
                      alert={errors.employeeId}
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
                render={({ field: { value, onChange } }) => {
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
                        disabled={!watch('employeeId')}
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
              render={({ field: { value, onChange } }) => (
                <span className='w-full'>
                  <Select
                    options={bundles}
                    value={value}
                    alert={errors.bundle}
                    onChange={(sel) => bundleOnChange(sel, onChange)}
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
            render={({ field: { value, onChange } }) => (
              <DatePicker
                value={value ? new Date(value) : null}
                minDate={new Date()}
                alert={errors.startDate}
                onChange={(date) =>
                  onChangeHandler('startDate', date, onChange)
                }
              />
            )}
          />
        </FormElement>

        {watch('startDate') && bundleServices?.length > 0 && (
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
                      idx > 0 && !service?.filling ? 'bg-gray-100' : '',
                    ].join(' ')}
                  >
                    <Collapse
                      title={
                        <div className='w-full flex justify-between'>
                          <p>
                            {idx + 1}. {service.name}
                          </p>

                          <span className='flex items-center gap-1'>
                            {(() => {
                              if (idx > 0 && !service?.filling) {
                                return (
                                  <p className='text-sm'>
                                    Өмнөх үйлчилгээг бөглөнө үү
                                  </p>
                                );
                              }

                              return service.chosenEmployee?.name &&
                                service.chosenTime ? (
                                <p className='text-sm text-primary'>
                                  {service.chosenEmployee.name} (
                                  {service.chosenTime})
                                </p>
                              ) : (
                                <TbAlertTriangleFilled
                                  color={service?.alert ? 'indianred' : 'gray'}
                                  size={18}
                                />
                              );
                            })()}
                          </span>
                        </div>
                      }
                      disabled={idx > 0 && !service?.filling}
                      customOpened={service.opened}
                      onChange={() => bundleOpenCollapseOnChange(service)}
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

                        {service.chosenEmployee.employeeId && (
                          <TimesRow
                            orderID={orderID}
                            bundleID={service?.bundleId}
                            employeeID={service.chosenEmployee.employeeId}
                            services={[service.id]}
                            startDate={getValues('startDate')}
                            selectedTime={service.chosenTime}
                            prevServiceID={service?.prevServiceID}
                            bundlePrevTime={service?.prevChosenTime}
                            control={control}
                            watch={watch}
                            errors={errors}
                            setError={setError}
                            chooseTimeHandler={(val) =>
                              bundleServicesOnChange('time', service, val, idx)
                            }
                          />
                        )}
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

export default ActionDrawer;
