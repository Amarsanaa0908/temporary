'use client';

import { useEffect, useState } from 'react';
import moment from 'moment';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { DatePicker, FormElement, Modal, Select } from '@/ui';
import { dateFormats } from '@/lib/constants';
import { apiList, callGet, callPost } from '@/axios/api';

const schema = Yup.object({
  category: Yup.string().required('Ангиллаа сонгоно уу'),
  subCategory: Yup.string().required('Дэд ангиллаа сонгоно уу'),
  startDate: Yup.date()
    .min(
      new Date(new Date().setHours(0, 0, 0, 0)),
      'Өнөөдрөөс хойших өдөр сонгоно уу'
    )
    .required('Эхлэх хугацаагаа оруулна уу'),
  endDate: Yup.string().required('Дуусах хугацаагаа оруулна уу'),
  userId: Yup.string().required('Онцлох газраа сонгоно уу'),
});

const ActionHighlight = ({ data, type, open, setIsLoading, setOpen }) => {
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [users, setUsers] = useState([]);

  const {
    formState: { errors },
    control,
    reset,
    watch,
    setValue,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (open) {
      if (data) {
        const _data = {
          ...data,
          subCategory: data.category === 'HOME' ? 'HOME' : data.subCategory,
        };

        reset(_data);
      }

      callGet(`${apiList.ref}filters=["parent_code", "SERVICE_CATEGORY"]`).then(
        (res) => {
          if (res?.items?.length > 0) {
            const { items } = res;

            let _options = [];

            _options.push({ value: 'HOME', label: 'Нүүр' });

            items.map((item) =>
              _options.push({
                value: item.code,
                label: item.name,
              })
            );

            setCategories(_options);
          }
        }
      );

      callGet(`${apiList.admin}/user`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const _options = items.map((item) => ({
            value: item.id,
            label: `${item.name}  ${item.username}`,
          }));

          setUsers(_options);
        }
      });
    } else {
      reset({});
    }
  }, [open, data]);

  const categoryHandler = (value, onChange) => {
    onChange(value);

    if (value === 'HOME') {
      subCategories.push({ value: 'HOME', label: 'Нүүр' });

      setValue('subCategory', 'HOME');
    } else {
      setValue('subCategory', '');
      setSubCategories([]);

      callGet(`${apiList.ref}filters=["parent_code", "${value}"]`).then(
        (res) => {
          if (res?.items?.length > 0) {
            const { items } = res;

            const _options = items.map((item) => ({
              value: item.code,
              label: item.name,
            }));

            setSubCategories(_options);
          }
        }
      );
    }
  };

  const onClose = () => {
    reset({});
    setCategories([]);
    setSubCategories([]);
    setUsers([]);

    setOpen(false);
  };

  const saveOnSubmit = (values) => {
    let DATA = {
      ...values,
      startDate: moment(values.startDate).format(dateFormats.WITHOUT_TIME),
      endDate: moment(values.endDate).format(dateFormats.WITHOUT_TIME),
    };

    if (data) {
      DATA = { id: data.id, ...DATA };
    }

    setIsLoading(true);

    callPost(`${apiList.highlight}`, DATA).then((res) => {
      if (res.status) {
        onClose();
      }

      setIsLoading(false);
    });
  };

  return (
    <Modal
      title={`Онцлох газар ${type}`}
      open={open}
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <FormElement
        label='Ангилал'
        message={errors.category?.message}
      >
        <Controller
          name='category'
          control={control}
          defaultValue={watch('category')}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={categories}
                value={value}
                alert={errors.category}
                onChange={(sel) => categoryHandler(sel && sel.value, onChange)}
              />
            </span>
          )}
        />
      </FormElement>

      <FormElement
        label='Дэд ангилал'
        message={errors.subCategory?.message}
      >
        <Controller
          name='subCategory'
          control={control}
          defaultValue={watch('subCategory')}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={categories}
                value={value}
                alert={errors.subCategory}
                disabled={watch('category') === 'HOME'}
                onChange={(sel) => onChange(sel && sel.value)}
              />
            </span>
          )}
        />
      </FormElement>

      <FormElement
        label='Эхлэх хугацаа'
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
              shownCleaner
              onChange={onChange}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Дуусах хугацаа'
        message={errors.endDate?.message}
      >
        <Controller
          name='endDate'
          control={control}
          defaultValue={watch('endDate')}
          render={({ field: { onChange, value } }) => (
            <DatePicker
              value={value ? new Date(value) : null}
              minDate={watch('startDate')}
              alert={errors.endDate}
              onChange={onChange}
              shownCleaner
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Онцлох газар'
        message={errors.userId?.message}
      >
        <Controller
          name='userId'
          control={control}
          defaultValue={watch('userId')}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={users}
                value={value}
                alert={errors.userId}
                onChange={(sel) => onChange(sel && sel.value)}
              />
            </span>
          )}
        />
      </FormElement>
    </Modal>
  );
};

export default ActionHighlight;
