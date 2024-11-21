'use client';

import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, Modal, Select, Textarea } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { apiList, callGet } from '@/axios/api';

const schema = Yup.object({
  name: Yup.string().required('Үйлчилгээний нэрээ оруулна уу'),
  category_code: Yup.string().required('Ангиллаа сонгоно уу'),
  sub_category_code: Yup.string().required('Дэд ангиллаа сонгоно уу'),
  typeCode: Yup.string().required('Төрөлөө сонгоно уу'),
  typeName: Yup.string().required('Бусад үйлчилгээгээ оруулна уу'),
  description: Yup.string().required('Тайлбараа оруулна уу'),
  price: Yup.string().required('Төлбөрөө оруулна уу'),
  duration_code: Yup.string().required('Хугацаагаа оруулна уу'),
  memo: Yup.object().required('Үйлчилгээний санамжаа оруулна уу'),
});

const EditService = ({ type, data, open, setOpen }) => {
  const { setReload } = useMainContext();

  const [categoryList, setCategoryList] = useState([]);
  const [subCateList, setSubCateList] = useState([]);
  const [typeList, setTypeList] = useState([]);
  const [subTypeList, setSubTypeList] = useState([]);
  const [durationList, setDurationList] = useState([]);

  const {
    formState: { errors },
    control,
    watch,
    getValues,
    setValue,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const setSubOptions = useCallback((setOptions, code) => {
    callGet(`${apiList.ref}filters=["parent_code", "${code}"]`).then((res) => {
      if (res?.items?.length > 0) {
        const { items } = res;

        const _options = items.map((item) => ({
          value: item.code,
          label: item.name,
        }));

        setOptions(_options);
      }
    });
  });

  const getDataHandler = useCallback(async () => {
    callGet(`${apiList.ref}filters=["parent_code", "SERVICE_DURATION"]`).then(
      (res) => {
        if (res?.items?.length > 0) {
          const _option = res.items.map((item) => ({
            value: item.code,
            label: item.name,
          }));

          setDurationList(_option);
        }
      }
    );

    const categoryRes = await callGet(
      `${apiList.ref}filters=["parent_code","SERVICE_CATEGORY"]`
    );
    const _categoryList = categoryRes?.items?.map((item) => ({
      value: item.code,
      label: item.name,
    }));

    const subCateRes = await callGet(
      `${apiList.ref}filters=["parent_code", "${data?.category_code}"]`
    );
    const _subCateList = subCateRes?.items?.map((item) => ({
      value: item.code,
      label: item.name,
    }));

    reset(data);
    setCategoryList(_categoryList);
    setSubCateList(_subCateList);
  }, [data]);

  useEffect(() => {
    if (open) {
      getDataHandler();
    }
  }, [open, getDataHandler]);

  const categoryOnChange = (option, onChange) => {
    setSubCateList([]);

    onChange(option.value);
    setValue('sub_category_code', '');

    setSubOptions(setSubCateList, option.value);
  };

  const saveOnSubmit = () => {};

  return (
    <Modal
      title={`Үйлчилгээ ${type}`}
      open={open}
      enableForm
      scrolling
      onOK={handleSubmit(saveOnSubmit)}
      onClose={() => setOpen(false)}
    >
      <FormElement
        label='Үйлчилгээний нэр'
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
        label='Ангилал'
        message={errors.category?.message}
      >
        <Controller
          name='category_code'
          control={control}
          render={({ field: { onChange } }) => (
            <Select
              options={categoryList}
              value={watch('category_code')}
              alert={errors.category_code}
              hiddenClear
              onChange={(opt) => categoryOnChange(opt, onChange)}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Дэд ангилал'
        message={errors.sub_category_code?.message}
      >
        <Controller
          name='sub_category_code'
          control={control}
          render={({ field: { onChange } }) => (
            <Select
              options={subCateList}
              value={watch('sub_category_code')}
              alert={errors.sub_category_code}
              hiddenClear
              onChange={(opt) => onChange(opt && opt.value)}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Төрөл'
        message={errors.typeCode?.message}
      >
        <Controller
          name='typeCode'
          control={control}
          render={({ field: { onChange } }) => (
            <Select
              options={typeList}
              value={watch('typeCode')}
              alert={errors.typeCode}
              hiddenClear
              onChange={(opt) => onChange(opt && opt.value)}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Бусад үйлчилгээ'
        message={errors.typeName?.message}
      >
        <Controller
          name='typeName'
          control={control}
          render={({ field: { onChange } }) => (
            <Select
              options={subTypeList}
              value={watch('typeName')}
              alert={errors.typeName}
              hiddenClear
              onChange={(opt) => onChange(opt && opt.value)}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Тайлбар'
        message={errors.description?.message}
      >
        <Controller
          name='description'
          control={control}
          defaultValue={watch('description') ?? ''}
          render={({ field: { onChange, value } }) => (
            <Textarea
              className='w-full'
              rows={4}
              value={value}
              maxLength={200}
              shownCount
              onChange={onChange}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Төлбөр'
        message={errors.price?.message}
      >
        <Controller
          name='price'
          control={control}
          defaultValue={watch('price') ?? ''}
          render={({ field }) => (
            <input
              className={['w-full', errors.price ? 'alert_input' : ''].join(
                ' '
              )}
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Хугацаа'
        message={errors.duration_code?.message}
      >
        <Controller
          name='duration_code'
          control={control}
          render={({ field: { onChange } }) => (
            <Select
              options={durationList}
              value={watch('duration_code')}
              alert={errors.duration_code}
              hiddenClear
              onChange={(opt) => onChange(opt && opt.value)}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Үйлчилгээний санамж'
        message={errors.memo?.message}
      >
        <Controller
          name='memo'
          control={control}
          defaultValue={watch('memo') ?? ''}
          render={({ field: { onChange, value } }) => (
            <Textarea
              className='w-full'
              rows={6}
              value={value}
              maxLength={500}
              shownCount
              onChange={onChange}
            />
          )}
        />
      </FormElement>
    </Modal>
  );
};

export default EditService;
