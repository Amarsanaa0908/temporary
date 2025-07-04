'use client';

import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import {
  FormElement,
  InputAddon,
  Modal,
  Notification,
  Photo,
  Select,
  Switch,
} from '@/ui';
import { createUUID, getIfEmpty } from '@/lib/helper';
import { onlyNumberRegex } from '@/lib/regex';
import { useMainContext } from '@/context/MainContext';
import { apiList, callGet, callPatch, callPost } from '@/axios/api';
import { SearchingIcon } from '@/utils/icons';

const schema = (id) =>
  Yup.object().shape({
    phone_number: id
      ? null
      : Yup.string()
          .required('Утасны дугаараа оруулна уу')
          .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  });

const Action = ({ data, type, isLoading, open, setIsLoading, setOpen }) => {
  const { fetchUserStatus } = useMainContext();

  const [phone, setPhone] = useState('');
  const [employees, setEmployees] = useState([]);
  const [changeCompany, setChangeCompany] = useState(false);
  const [companies, setCompanies] = useState([]);
  const [choseCompany, setChoseCompany] = useState('');
  const [permissions, setPermissions] = useState([]);
  const [services, setServices] = useState([]);
  const [servicesObj, setServicesObj] = useState({});

  const {
    formState: { errors },
    register,
    setValue,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema(data?.id)),
  });

  const fetchEmployees = useCallback((phone) => {
    callGet(`${apiList.employee}/all?filters=["phoneNumber","${phone}"]`).then(
      (res) => {
        if (res?.items?.length > 0) {
          setEmployees(res.items);
        }
      }
    );
  }, []);

  useEffect(() => {
    if (open) {
      const PERMISSIONS = [
        {
          code: 'timetable',
          label: 'Цагийн хуваарь',
          value: data?.timetablePermission,
        },
        {
          code: 'order',
          label: 'Захиалга нэмэх',
          value: data?.orderPermission,
        }
      ];

      setPermissions(PERMISSIONS);
      setServicesObj(data.services);

      callGet(`${apiList.service}/list`).then((res) => {
        if (res?.items?.length > 0) {
          setServices(res.items);
        }
      });
    }
  }, [isLoading, open, data]);

  useEffect(() => {
    if (changeCompany) {
      callGet(`${apiList.employee}/companies`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const options = items.map((item) => ({
            value: item.id,
            label: item.name,
          }));

          setCompanies(options);
        }
      });
    }
  }, [changeCompany]);

  useEffect(() => {
    if (open && String(phone).length === 8) {
      fetchEmployees(phone);
    }
  }, [open, phone, fetchEmployees]);

  const phoneOnChange = (e) => {
    setPhone(e.target.value);
    setValue('phone_number', e.target.value);
  };

  const serviceOnSwitch = (service) => {
    let tmpObj = { ...servicesObj };

    if (Object.keys(tmpObj).includes(service.id)) {
      delete tmpObj[service.id];
    } else {
      tmpObj = { ...tmpObj, [service.id]: service.duration_code };
    }

    setServicesObj(tmpObj);
  };

  const onClose = () => {
    reset();
    setOpen(false);

    setPhone('');
    setEmployees([]);
    setPermissions([]);
    setServices([]);
  };

  const saveOnSubmit = () => {
    setIsLoading(true);

    const DATA = {
      id: data.id,
      phoneNumber: phone,
      service: [],
    };

    permissions.map((permission) => {
      DATA[permission.code] = permission.value;
    });

    for (const id in servicesObj) {
      DATA.service.push({
        id,
        duration: servicesObj[id],
      });
    }

    if (data?.id) {
      callPatch(`${apiList.employee}/`, DATA).then((res) => {
        if (res?.status) {
          onClose();
        }

        setIsLoading(false);
      });
    } else {
      callPost(`${apiList.employee}/`, DATA).then((res) => {
        if (res?.status) {
          fetchUserStatus();
          onClose();
        }

        setIsLoading(false);
      });
    }
  };

  const changeCompanyOnClick = () => {
    if (choseCompany) {
      setIsLoading(true);

      const DATA = { id: data.id, parentId: choseCompany };

      callPatch(`${apiList.employee}/parent`, DATA).then((res) => {
        if (res?.status) {
          setChangeCompany(false);
          onClose();

          setIsLoading(false);
        }
      });
    } else {
      Notification.warning({ desc: 'Компани хоосон байна' });
    }
  };

  return (
    <Modal
      title={type === 'add' ? 'Ажилтан нэмэх' : 'Тохиргоо'}
      open={open}
      enableForm
      widthFit
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <Modal
        open={changeCompany}
        onClose={() => setChangeCompany(false)}
        onOK={changeCompanyOnClick}
      >
        <FormElement
          label='Солих боломжтой компаниуд'
          hideAsterisk
        >
          <Select
            value={choseCompany}
            options={companies}
            onChange={(opt) => setChoseCompany(opt.value)}
          />
        </FormElement>
      </Modal>

      <div className='no_arrow flex flex-col gap-4'>
        {data?.id ? (
          <div className='flex flex-col gap-2'>
            <div className='flex justify-between'>
              <span>Утасны дугаар: {data?.phoneNumber}</span>

              <span className='flex items-center gap-2'>
                <p className='text-sm'>Компани солих</p>
                <Switch
                  checked={changeCompany}
                  onChange={(val) => setChangeCompany(!val)}
                />
              </span>
            </div>
          </div>
        ) : (
          <>
            <p className='text-gray-500 text-sm'>
              Ажилтны бүртгэлтэй утасны дугаараар хайж нэмнэ үү
            </p>

            <FormElement
              label='Утасны дугаар'
              message={errors.phone_number?.message}
            >
              <InputAddon
                id='phone_number'
                before={<SearchingIcon />}
                placeholder='Хайх...'
                type='number'
                noArrow
                register={register}
                onChange={phoneOnChange}
              />
            </FormElement>

            <div className='flex gap-4'>
              <b className='font-medium'>Ажилтан</b>

              <ul className='flex flex-col gap-3'>
                {employees?.length > 0 &&
                  employees.map((user) => (
                    <li
                      key={createUUID()}
                      className='flex items-center gap-2'
                    >
                      <Photo
                        className='w-10 h-10'
                        image={user?.profileImg}
                        avatar
                      />

                      <div className='flex flex-col text-sm'>
                        <p>{getIfEmpty(user?.nickname, true)}</p>
                        <p className='text-gray-500'>
                          {getIfEmpty(user?.profession, true)}
                        </p>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          </>
        )}

        <div className='flex flex-col sm:flex-row gap-4'>
          <div className='h-fit flex flex-col items-center gap-2 border rounded-xl pl-2 pr-3 pt-1 pb-2'>
            <b className='font-medium'>Эрхийн тохиргоо</b>

            <ul className='w-full flex flex-col gap-2'>
              {permissions?.length > 0 &&
                permissions.map((permission, idx) => (
                  <li
                    key={createUUID()}
                    className='w-full flex justify-between gap-2 border-t pt-2'
                  >
                    {permission.label}

                    <Switch
                      checked={permission.value}
                      onChange={() =>
                        setPermissions((prev) =>
                          prev.map((item, index) =>
                            idx === index
                              ? { ...item, value: !item.value }
                              : item
                          )
                        )
                      }
                    />
                  </li>
                ))}
            </ul>
          </div>

          <div className='flex flex-col items-center gap-2 border rounded-xl pl-2 pr-3 pt-1 pb-2'>
            <b className='font-medium'>Үзүүлэх үйлчилгээ</b>

            <ul className='w-full flex flex-col gap-2'>
              {services?.length > 0 &&
                services.map((service) => (
                  <li
                    key={createUUID()}
                    className='w-full flex justify-between gap-2 border-t pt-2'
                  >
                    <span className='flex items-center gap-1'>
                      {service.name}
                      <p className='text-xs'>({service.duration})</p>
                    </span>

                    <Switch
                      checked={servicesObj && servicesObj[service.id]}
                      onChange={() => serviceOnSwitch(service)}
                    />
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default Action;
