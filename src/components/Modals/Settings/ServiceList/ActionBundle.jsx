'use client';

import { useEffect, useState } from 'react';
import { LuIterationCw } from 'react-icons/lu';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { formatAmount } from '@/lib/helper';
import { SettingsIcon } from '@/utils/icons';
import {
  DragAndDrop,
  FormElement,
  InputAddon,
  Modal,
  Select,
  Switch,
  Textarea,
} from '@/ui';
import { apiList, callGet, callPost } from '@/axios/api';
import ChooseServices from './ChooseServices';

const schema = (isEndDate) =>
  Yup.object({
    name: Yup.string().required('Багцын нэрээ оруулна уу'),
    memo: Yup.string().required('Тайлбараа оруулна уу'),
    services: Yup.lazy((value) =>
      Array.isArray(value)
        ? Yup.array()
            .required('Үйлчилгээгээ оруулна уу')
            .min(1, 'Үйлчилгээгээ оруулна уу')
        : Yup.string().required('Үйлчилгээгээ оруулна уу')
    ),
    endDate: isEndDate
      ? Yup.string().required('Дуусах хугацаагаа оруулна уу')
      : null,
    comparePrice: Yup.string().required('Үнээ оруулна уу'),
    price: Yup.string()
      .required('Хямдарсан үнээ оруулна уу')
      .test(
        'is-less-than-comparePrice',
        'Үндсэн төлбөрөөс бага дүн оруулна уу',
        function (value) {
          const { comparePrice } = this.parent;

          const _price = parseInt(formatAmount(value).parse);
          const _comparePrice = parseInt(formatAmount(comparePrice).parse);

          return _price <= _comparePrice;
        }
      ),
  });

const ActionBundle = ({
  type,
  data,
  open,
  isLoading,
  setIsLoading,
  setOpen,
}) => {
  const [openServices, setOpenServices] = useState(false);
  const [servicesList, setServicesList] = useState([]);
  const [chosenServices, setChosenServices] = useState([]);
  const [isEndDate, setIsEndDate] = useState(false);
  const [choseMonth, setChoseMonth] = useState();
  const [choseDay, setChoseDay] = useState();

  const {
    formState: { errors },
    control,
    watch,
    setValue,
    setError,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema(isEndDate)),
  });

  const year = moment().year();
  const monthsList = Array.from({ length: 12 }, (_, idx) => ({
    value: `${idx + 1}`,
    label: `${idx + 1}-р сар`,
  }));

  // Сонгогдсон сар, жилд тохируулж хоногийн тоог тодорхойлох
  const daysInMonth = moment(`${year}-${choseMonth}`, 'YYYY-MM').daysInMonth();
  const daysList = Array.from({ length: daysInMonth }, (_, idx) => ({
    value: idx + 1,
    label: idx + 1,
  }));

  async function getInitailData() {
    await callGet('/service/list?filters=[["is_active","=","true"]]').then(
      (res) => {
        if (res?.items?.length > 0) {
          const { items } = res;
          const allServices = items.map((item) => ({
            ...item,
            chosen: false,
          }));

          if (data) {
            const prevServices = data?.services;

            const updatedServices = allServices?.map((service) => ({
              ...service,
              chosen: prevServices.some((prev) => prev.id === service.id),
            }));

            setServicesList(updatedServices);

            const _data = {
              ...data,
              services: formatServicesForDrag(updatedServices),
            };

            if (_data.endDate) {
              const _month = String(moment(_data.endDate).month() + 1);
              const _day = moment(_data.endDate).day();

              setChoseMonth(_month);
              setChoseDay(_day);

              setIsEndDate(true);
            }

            reset(_data);
          } else {
            setServicesList(allServices);
          }
        }
      }
    );
  }

  function formatServicesForDrag(val) {
    const _services = val ?? chosenServices;
    const chosen = _services.filter((item) => item.chosen);

    let formatted = [];

    if (chosen?.length > 0) {
      formatted = chosen.map((service, idx) => ({
        service_id: service.id,
        id: idx + 1,
        number: idx + 1,
        label: service.name,
        prefix: formatAmount(service.price).formatted,
        prefixBold: true,
      }));
    }

    return formatted;
  }

  useEffect(() => {
    if (open) {
      getInitailData();
    } else {
      reset({});
    }
  }, [open, data]);

  useEffect(() => {
    if (chosenServices?.length > 0) {
      let total = 0;

      chosenServices.map(
        (item) => item?.chosen && (total += parseInt(item.price))
      );

      setValue('comparePrice', total);
      setValue('price', total);
    }
  }, [chosenServices]);

  const formatDate = (val) => String(val).padStart(2, '0');

  const monthOnChange = (val, onChange) => {
    val && setChoseMonth(val);

    if (val && choseDay) {
      const _val =
        moment().year() + `-${formatDate(val)}-` + formatDate(choseDay);

      onChange(_val);
    }
  };

  const dayOnChange = (val, onChange) => {
    if (val) {
      setChoseDay(val);

      const _val =
        moment().year() + `-${formatDate(choseMonth)}-` + formatDate(val);

      onChange(_val);
    }
  };

  const onClose = () => {
    setOpen(false);

    setChoseMonth('');
    setChoseDay('');
    setIsEndDate(false);
    reset({});
  };

  const saveOnSubmit = async (values) => {
    setIsLoading(true);

    const _values = await {
      ...values,
      endDate: values.endDate
        ? moment(values.endDate).format(dateFormats.WITHOUT_TIME)
        : '0001-01-01',
      comparePrice: values.comparePrice
        ? parseInt(formatAmount(values.comparePrice).parse)
        : 0,
      price: values.price ? parseInt(formatAmount(values.price).parse) : 0,
      services: values.services.map((service) => ({
        id: service.service_id,
        sortOrder: service.number,
      })),
    };

    callPost(`${apiList.service}/bundle`, _values).then((res) => {
      if (res?.status) {
        setIsLoading(false);
        onClose();
      } else {
        setIsLoading(false);
      }
    });
  };

  return (
    <Modal
      title={`Багц үйлчилгээ ${type}`}
      width={432}
      open={open}
      isLoading={isLoading}
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <ChooseServices
        open={openServices}
        services={servicesList}
        onChange={(val) => {
          setValue('services', formatServicesForDrag(val));
          setError('services', null);
        }}
        setServicesList={setServicesList}
        setChosenServices={setChosenServices}
        onClose={() => setOpenServices(false)}
      />

      <FormElement
        label='Багцын нэр'
        message={errors.name?.message}
      >
        <Controller
          name='name'
          control={control}
          defaultValue={watch('name') ?? ''}
          render={({ field }) => (
            <input
              className={['w-full', errors.name ? 'alert_input' : ''].join(' ')}
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Тайлбар'
        message={errors.memo?.message}
      >
        <Controller
          name='memo'
          control={control}
          defaultValue={watch('memo') ?? ''}
          render={({ field: { onChange, value } }) => (
            <Textarea
              className='w-full'
              rows={4}
              type={errors.memo?.message && 'alert'}
              value={value}
              maxLength={200}
              shownCount
              onChange={onChange}
            />
          )}
        />
      </FormElement>

      <div className='relative'>
        <FormElement
          label='Багцад орох үйлчилгээ'
          message={errors.services?.message}
        >
          <Controller
            name='services'
            control={control}
            defaultValue={watch('services') ?? []}
            render={({ field: { onChange, value } }) => (
              <div
                className={[
                  'flex w-full min-h-32 max-h-[246px] overflow-scroll border  rounded-xl',
                  errors.services?.message ? 'border-red-300' : '',
                ].join(' ')}
              >
                {value?.length > 0 ? (
                  <div className='w-full p-1'>
                    <div className='absolute -top-[6px] right-0 flex items-end gap-1'>
                      <button
                        className='text_btn h-auto p-1'
                        type='button'
                        onClick={() => onChange(formatServicesForDrag())}
                      >
                        <LuIterationCw size={14} />
                      </button>

                      <button
                        className='text_btn h-auto p-1'
                        type='button'
                        onClick={() => setOpenServices(true)}
                      >
                        <SettingsIcon />
                      </button>
                    </div>

                    <DragAndDrop
                      items={value}
                      hideReset
                      onChange={onChange}
                    />
                  </div>
                ) : (
                  <button
                    className='normal_btn h-auto m-auto my-auto'
                    type='button'
                    onClick={() => setOpenServices(true)}
                  >
                    + Нэмэх
                  </button>
                )}
              </div>
            )}
          />
        </FormElement>
      </div>

      <label className='flex justify-between gap-2'>
        Багцын дуусах хугацааг оруулах эсэх
        <Switch
          checked={isEndDate}
          onChange={(checked) => {
            setIsEndDate(!checked);
            setValue('endDate', '');
          }}
        />
      </label>

      {isEndDate && (
        <FormElement
          label='Багцын дуусах хугацаа'
          message={errors.endDate?.message}
        >
          <Controller
            name='endDate'
            control={control}
            render={({ field: { onChange } }) => (
              <span className='w-full flex gap-2'>
                <Select
                  placeholder='Сар сонгох...'
                  options={monthsList}
                  value={choseMonth}
                  alert={errors.endDate?.message}
                  menuFull
                  onChange={(sel) => monthOnChange(sel && sel.value, onChange)}
                />
                <Select
                  placeholder={
                    choseMonth ? 'Өдөр сонгох...' : 'Сараа оруулна уу!'
                  }
                  options={daysList}
                  value={choseDay}
                  disabled={!choseMonth}
                  alert={errors.endDate?.message}
                  menuFull
                  onChange={(sel) => dayOnChange(sel && sel.value, onChange)}
                />
              </span>
            )}
          />
        </FormElement>
      )}

      <FormElement
        label='Төлбөр'
        message={errors.comparePrice?.message}
      >
        <Controller
          name='comparePrice'
          control={control}
          defaultValue={watch('comparePrice') ?? ''}
          render={({ field: { onChange, value } }) => (
            <InputAddon
              after='₮'
              value={formatAmount(value, 1).formatted}
              alert={errors.comparePrice?.message}
              noArrow
              onChange={(e) =>
                onChange(formatAmount(e.target.value, 1).formatted)
              }
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Хямдарсан төлбөр'
        message={errors.price?.message}
      >
        <Controller
          name='price'
          control={control}
          defaultValue={watch('price') ?? ''}
          render={({ field: { onChange, value } }) => (
            <InputAddon
              after='₮'
              value={formatAmount(value, 1).formatted}
              alert={errors.price?.message}
              noArrow
              onChange={onChange}
            />
          )}
        />
      </FormElement>
    </Modal>
  );
};

export default ActionBundle;
