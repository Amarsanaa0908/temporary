'use client';

import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, Modal, Select, Textarea } from '@/ui';
import { apiList, callGet } from '@/axios/api';

const schema = Yup.object({
  name: Yup.string().required('Үйлчилгээний нэрээ оруулна уу'),
  category_code: Yup.string().required('Ангиллаа сонгоно уу'),
  sub_category_code: Yup.string().required('Дэд ангиллаа сонгоно уу'),
  typeCode: Yup.string().required('Төрөлөө сонгоно уу'),
  typeName: Yup.string().required('Бусад үйлчилгээгээ оруулна уу'),
  price: Yup.string().required('Төлбөрөө оруулна уу'),
  duration_code: Yup.string().required('Хугацаагаа оруулна уу'),
});

const ActionService = ({ type, data, open, setIsLoading, setOpen }) => {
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

  const fetchDataHandler = useCallback(async () => {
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

  const fetchSubOptions = useCallback((code) => {
    callGet(`${apiList.ref}filters=["parent_code", "${code}"]`).then((res) => {
      if (res?.items?.length > 0) {
        const { items } = res;

        const _options = items.map((item) => ({
          value: item.code,
          label: item.name,
        }));

        setSubCateList(_options);
      }
    });
  });

  const fetchTypeOptions = useCallback((code) => {
    callGet(`${apiList.ref}filters=["parent_code", "${code}"]`).then((res) => {
      if (res?.items?.length > 0) {
        let _options = res.items;
        _options.push({ value: 'TYPE_OTHER', label: 'Бусад' });

        setTypes(_options);
      }
    });
  }, []);

  useEffect(() => {
    if (open) {
      fetchDataHandler();
    } else {
      reset({});
    }
  }, [open, fetchDataHandler]);

  const categoryOnChange = (value) => {
    setSubCateList([]);

    setValue('category_code', value);
    setValue('sub_category_code', '');

    fetchSubOptions(value);
  };

  const subCategoryOnChange = (value) => {
    setTypeList([]);

    setValue('sub_category_code', value);
    setValue('typeCode', '');

    fetchTypeOptions(value);
  };

  const onClose = () => {
    setOpen(false);
    reset({});
  };

  const saveOnSubmit = () => {};

  return (
    <Modal
      title={`Үйлчилгээ ${type}`}
      open={open}
      enableForm
      scrolling
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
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
          defaultValue={watch('category_code')}
          render={({ field: { value } }) => (
            <Select
              options={categoryList}
              value={value}
              alert={errors.category_code}
              hiddenClear
              onChange={(sel) => categoryOnChange(sel && sel.value)}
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
          value={watch('sub_category_code')}
          render={({ field: { value } }) => (
            <Select
              options={subCateList}
              value={value}
              alert={errors.sub_category_code}
              hiddenClear
              disabled={!watch('category_code')}
              onChange={(sel) => subCategoryOnChange(sel && sel.value)}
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
          defaultValue={watch('typeCode')}
          render={({ field: { onChange, value } }) => (
            <Select
              options={typeList}
              value={value}
              alert={errors.typeCode}
              hiddenClear
              disabled={!watch('sub_category_code')}
              onChange={(sel) => onChange(sel && sel.value)}
            />
          )}
        />
      </FormElement>

      {watch('typeCode') && (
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
                onChange={(sel) => onChange(sel && sel.value)}
              />
            )}
          />
        </FormElement>
      )}

      <FormElement
        label='Тайлбар'
        hideAsterisk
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
              onChange={(sel) => onChange(sel && sel.value)}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Үйлчилгээний санамж'
        hideAsterisk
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

export default ActionService;
