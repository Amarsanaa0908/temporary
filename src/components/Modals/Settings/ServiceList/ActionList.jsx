'use client';

import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { USER_ROLES } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { formatAmount } from '@/lib/helper';
import { AskCircleIcon } from '@/utils/icons';
import {
  FormElement,
  InputAddon,
  Modal,
  Select,
  Switch,
  Textarea,
  Tooltip,
} from '@/ui';
import { apiList, callGet, callPost, callPut } from '@/axios/api';
import { useMainContext } from '@/context/MainContext';

const schema = (subCateList, typeList, isTypeOther, isPrePayment) =>
  Yup.object({
    name: Yup.string().required('Үйлчилгээний нэрээ оруулна уу'),
    category_code: Yup.string().required('Ангиллаа сонгоно уу'),
    sub_category_code:
      subCateList?.length > 0
        ? Yup.string().required('Дэд ангиллаа сонгоно уу')
        : null,
    type_code:
      typeList?.length > 1 ? Yup.string().required('Төрөлөө сонгоно уу') : null,
    sub_category_name: isTypeOther
      ? Yup.string().required('Бусад үйлчилгээгээ оруулна уу')
      : null,
    price: Yup.string().required('Үндсэн төлбөрөө оруулна уу'),
    compare_price: Yup.string().test(
      'is-less-than-price',
      'Үндсэн төлбөрөөс бага дүн оруулна уу',
      function (value) {
        const { price } = this.parent;

        const _price = parseInt(formatAmount(value).parse);
        const _comparePrice = parseInt(formatAmount(price).parse);

        return _price <= _comparePrice;
      }
    ),
    duration_code: Yup.string().required('Хугацаагаа оруулна уу'),
    pre_payment: isPrePayment
      ? Yup.string().required('Урьдчилгаа төлбөрөө оруулна уу')
      : null,
  });

const ActionList = ({ type, data, open, setIsLoading, setOpen }) => {
  const { fetchUserStatus } = useMainContext();

  const IS_CEO = getUserRole() === USER_ROLES.individual;

  const [categoryList, setCategoryList] = useState([]);
  const [subCateList, setSubCateList] = useState([]);
  const [typeList, setTypeList] = useState([]);
  const [isTypeOther, setIsTypeOther] = useState(false);
  const [durationList, setDurationList] = useState([]);
  const [isPrePayment, setIsPrePayment] = useState(false);

  const {
    formState: { errors },
    control,
    watch,
    setValue,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(
      schema(subCateList, typeList, isTypeOther, isPrePayment)
    ),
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
    const _categoryList = categoryRes?.items
      ?.filter((item) => item.code !== 'SERVICE_CATEGORY_0')
      .map((item) => ({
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
    setIsPrePayment(parseInt(data?.pre_payment) > 0);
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
    // callGet(`${apiList.ref}filters=["parent_code", "${code}"]`).then((res) => {
    //   if (res?.items) {
    //     const { items } = res;
    //     const _options = items.map((item) => ({
    //       value: item.code,
    //       label: item.name,
    //     }));

    //     _options.push({ value: 'TYPE_OTHER', label: 'Бусад' });

    //     setTypeList(_options);
    //   }
    // });

    fetch(
      `https://orgapi.timex.mn/api/v1/ref?filters=["parent_code", "${code}"]`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network res was not ok');
        }
        return res.json();
      })
      .then((res) => {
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
    fetchSubOptions(value);

    setValue('type_code', '');
    setValue('sub_category_code', '');
    setValue('sub_category_name', '');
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

  const saveOnSubmit = (values) => {
    setIsLoading(true);

    const _price = formatAmount(values.price).parse;
    const _comparePrice = formatAmount(values.compare_price).parse;
    const _prePayment = formatAmount(values.pre_payment ?? 0).parse;

    let DATA = {
      name: values.name,
      category: values.category_code,
      subCategory: values.sub_category_code,
      subCategoryName: values.sub_category_name,
      typeCode: values.type_code,
      description: values.description,
      price: parseFloat(_price),
      comparePrice: parseFloat(_comparePrice),
      duration: values.duration_code,
      memo: values.memo,
      prePayment: parseFloat(_prePayment),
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
      if (IS_CEO) {
        callPost(`${apiList.ceo}/service`, DATA).then((res) => {
          if (res?.status) {
            fetchUserStatus();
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
    }
  };

  return (
    <Modal
      title={`Үйлчилгээ ${type}`}
      width={480}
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
          render={({ field: { value, onChange } }) => (
            <Select
              options={categoryList}
              value={value}
              alert={errors.category_code?.message}
              onChange={(sel) => categoryOnChange(sel && sel.value, onChange)}
            />
          )}
        />
      </FormElement>

      {subCateList?.length > 0 && (
        <FormElement
          label='Дэд ангилал'
          message={errors.sub_category_code?.message}
        >
          <Controller
            name='sub_category_code'
            control={control}
            defaultValue={watch('sub_category_code') ?? ''}
            render={({ field: { value, onChange } }) => (
              <Select
                options={subCateList}
                value={value}
                alert={errors.sub_category_code?.message}
                onChange={(sel) =>
                  subCategoryOnChange(sel && sel.value, onChange)
                }
              />
            )}
          />
        </FormElement>
      )}

      {typeList?.length > 1 && (
        <FormElement
          label='Төрөл'
          message={errors.type_code?.message}
        >
          <Controller
            name='type_code'
            control={control}
            defaultValue={watch('type_code') ?? ''}
            render={({ field: { value, onChange } }) => {
              const onChangeHanlder = (val) => {
                onChange(val);

                if (val === 'TYPE_OTHER') {
                  setIsTypeOther(true);
                } else {
                  setIsTypeOther(false);
                  setValue('sub_category_name', '');
                }
              };

              return (
                <Select
                  options={typeList}
                  value={value}
                  alert={errors.type_code?.message}
                  disabled={!watch('sub_category_code')}
                  onChange={(sel) => onChangeHanlder(sel && sel.value)}
                />
              );
            }}
          />
        </FormElement>
      )}

      {watch('type_code') === 'TYPE_OTHER' && (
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
          render={({ field: { value, onChange } }) => (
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

      <div className='grid grid-cols-2 gap-4'>
        <FormElement
          label='Үндсэн төлбөр'
          message={errors.price?.message}
        >
          <Controller
            name='price'
            control={control}
            defaultValue={watch('price') ?? ''}
            render={({ field: { value, onChange } }) => (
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
          label='Хямдарсан төлбөр'
          hideAsterisk
          message={errors.compare_price?.message}
        >
          <Controller
            name='compare_price'
            control={control}
            defaultValue={watch('compare_price') ?? ''}
            render={({ field: { value, onChange } }) => (
              <InputAddon
                after={
                  <Tooltip
                    content='Хямдарсан төлбөр'
                    placement='top'
                  >
                    <AskCircleIcon size={18} />
                  </Tooltip>
                }
                value={formatAmount(value, 1).formatted}
                alert={errors.compare_price}
                noArrow
                onChange={(e) =>
                  onChange(formatAmount(e.target.value, 1).formatted)
                }
              />
            )}
          />
        </FormElement>
      </div>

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
          render={({ field: { value, onChange } }) => (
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

      <label className='flex justify-between gap-2'>
        Урьдчилгаа авах эсэх
        <Switch
          checked={isPrePayment}
          onChange={(checked) => {
            setIsPrePayment(!checked);
            setValue('pre_payment', '');
          }}
        />
      </label>

      {isPrePayment && (
        <FormElement
          label='Урьдчилгаа төлбөр'
          message={errors.pre_payment?.message}
        >
          <Controller
            name='pre_payment'
            control={control}
            defaultValue={watch('pre_payment') ?? ''}
            render={({ field: { value, onChange } }) => (
              <InputAddon
                after='₮'
                value={formatAmount(value, 1).formatted}
                alert={errors.pre_payment}
                noArrow
                onChange={(e) =>
                  onChange(formatAmount(e.target.value, 1).formatted)
                }
              />
            )}
          />
        </FormElement>
      )}
    </Modal>
  );
};

export default ActionList;
