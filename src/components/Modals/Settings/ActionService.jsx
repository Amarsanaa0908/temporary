'use client';

import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { formatAmount } from '@/lib/helper';
import { FormElement, InputAddon, Modal, Select, Textarea } from '@/ui';
import { apiList, callGet, callPost, callPut } from '@/axios/api';
import { useMainContext } from '@/context/MainContext';

const schema = Yup.object({
  name: Yup.string().required('Үйлчилгээний нэрээ оруулна уу'),
  category_code: Yup.string().required('Ангиллаа сонгоно уу'),
  sub_category_code: Yup.string().required('Дэд ангиллаа сонгоно уу'),
  type_code: Yup.string().required('Төрөлөө сонгоно уу'),
  sub_category_name: Yup.string().required('Бусад үйлчилгээгээ оруулна уу'),
  price: Yup.string().required('Төлбөрөө оруулна уу'),
  duration_code: Yup.string().required('Хугацаагаа оруулна уу'),
});

const ActionService = ({ type, data, open, setIsLoading, setOpen }) => {
  const { fetchUserStatus } = useMainContext();

  const [categoryList, setCategoryList] = useState([]);
  const [subCateList, setSubCateList] = useState([]);
  const [typeList, setTypeList] = useState([]);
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

    const typeRes = await callGet(
      `${apiList.ref}filters=["parent_code", "${data?.sub_category_code}"]`
    );
    const _typeList =
      typeRes?.items?.length > 0
        ? typeRes.items.map((item) => ({
            value: item.code,
            label: item.name,
          }))
        : [];
    _typeList.push({ value: 'TYPE_OTHER', label: 'Бусад' });

    reset(data);
    setCategoryList(_categoryList);
    setSubCateList(_subCateList);
    setTypeList(_typeList);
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
      if (res?.items) {
        const { items } = res;
        const _options = items.map((item) => ({
          value: item.code,
          label: item.name,
        }));

        _options.push({ value: 'TYPE_OTHER', label: 'Бусад' });

        setTypeList(_options);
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

  const categoryOnChange = (value, onChange) => {
    setSubCateList([]);
    setTypeList([]);

    onChange(value);
    setValue('sub_category_code', '');
    setValue('type_code', '');

    fetchSubOptions(value);
  };

  const subCategoryOnChange = (value, onChange) => {
    setTypeList([]);

    onChange(value);
    setValue('type_code', '');

    fetchTypeOptions(value);
  };

  const onClose = () => {
    setOpen(false);
    reset({});
  };

  const saveOnSubmit = () => {
    setIsLoading(true);

    const _price = formatAmount(getValues('price')).parse;

    let DATA = {
      name: getValues('name'),
      category: getValues('category_code'),
      subCategory: getValues('sub_category_code'),
      subCategoryName: getValues('sub_category_name'),
      typeCode: getValues('type_code'),
      description: getValues('description'),
      price: parseFloat(_price),
      duration: getValues('duration_code'),
      memo: getValues('memo'),
    };

    if (data?.id) {
      DATA = { id: data.id, ...DATA };

      callPut(`${apiList.service}/`, DATA).then((res) => {
        if (res?.status) {
          onClose();
        }

        setIsLoading(false);
      });
    } else {
      callPost(`${apiList.service}/`, DATA).then((res) => {
        if (res?.status) {
          fetchUserStatus();
          onClose();
        }

        setIsLoading(false);
      });
    }
  };

  return (
    <Modal
      title={`Үйлчилгээ ${type}`}
      open={open}
      enableForm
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
        message={errors.category_code?.message}
      >
        <Controller
          name='category_code'
          control={control}
          defaultValue={watch('category_code') ?? ''}
          render={({ field: { onChange, value } }) => (
            <Select
              options={categoryList}
              value={value}
              alert={errors.category_code?.message}
              onChange={(sel) => categoryOnChange(sel && sel.value, onChange)}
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
          defaultValue={watch('sub_category_code') ?? ''}
          render={({ field: { onChange, value } }) => (
            <Select
              options={subCateList}
              value={value}
              alert={errors.sub_category_code?.message}
              disabled={!watch('category_code')}
              onChange={(sel) =>
                subCategoryOnChange(sel && sel.value, onChange)
              }
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Төрөл'
        message={errors.type_code?.message}
      >
        <Controller
          name='type_code'
          control={control}
          defaultValue={watch('type_code') ?? ''}
          render={({ field: { onChange, value } }) => (
            <Select
              options={typeList}
              value={value}
              alert={errors.type_code?.message}
              disabled={!watch('sub_category_code')}
              onChange={(sel) => onChange(sel && sel.value)}
            />
          )}
        />
      </FormElement>

      {watch('type_code') && (
        <FormElement
          label='Бусад үйлчилгээ'
          message={errors.sub_category_name?.message}
        >
          <Controller
            name='sub_category_name'
            control={control}
            defaultValue={watch('sub_category_name') ?? ''}
            render={({ field }) => (
              <input
                className={['w-full', errors.name ? 'alert_input' : ''].join(
                  ' '
                )}
                {...field}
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
          render={({ field: { onChange, value } }) => (
            <InputAddon
              after='₮'
              value={formatAmount(value, 1).formatted}
              alert={errors.price}
              noArrow
              onChange={(e) =>
                onChange(formatAmount(e.target.value, 1).formatted)
              }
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
              alert={errors.duration_code?.message}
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
