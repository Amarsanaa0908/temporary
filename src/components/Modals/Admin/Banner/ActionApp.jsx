'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import {
  PhotoUploader,
  FormElement,
  Select,
  DatePicker,
  RadioButton,
  Modal,
} from '@/ui';
import { apiList, callGet, callPost } from '@/axios/api';

const schema = (linkType) =>
  Yup.object({
    parentCategoryCode: Yup.string().required('Ангилалаа оруулна уу'),
    categoryCode: Yup.string().required('Дэд ангилалаа оруулна уу'),
    startDate: Yup.string().required('Эхлэх хугацаагаа оруулна уу'),
    endDate: Yup.string().required('Дуусах хугацаагаа оруулна уу'),
    link:
      linkType === 'url' ? Yup.string().required('Линкээ оруулна уу') : null,
    userId:
      linkType === 'user'
        ? Yup.string().required('Хэрэглэгчээ оруулна уу')
        : null,
    sortOrder: Yup.string().required('Дараалалаа оруулна уу'),
    image: Yup.string().required('Баннераа оруулна уу'),
  });

const ActionApp = ({ type, data, open, setIsLoading, setOpen }) => {
  const [mainCatetories, setMainCategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [linkType, setLinkType] = useState('');
  const [banner, setBanner] = useState('');

  const {
    formState: { errors },
    control,
    watch,
    getValues,
    setValue,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema(linkType)),
  });

  const fecthCategory = (value) => {
    const choseParent = watch('parentCategoryCode')
      ? watch('parentCategoryCode')
      : value;

    callGet(`${apiList.ref}filters=["parent_code", "${choseParent}"]`).then(
      (res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const _options = items.map((item) => ({
            value: item.code,
            label: item.name,
          }));

          setCategories(_options);
        }
      }
    );
  };

  useEffect(() => {
    if (open) {
      reset(data);

      setBanner(data?.image);

      if (data?.link) {
        setLinkType('url');
      }
      if (data?.userId) {
        setLinkType('user');
      }

      callGet(`${apiList.ref}filters=["parent_code", "SERVICE_CATEGORY"]`).then(
        (res) => {
          if (res?.items?.length > 0) {
            const { items } = res;

            const option = items.map((item) => ({
              value: item.code,
              label: item.name,
            }));

            setMainCategories(option);
          }
        }
      );

      fecthCategory();
    } else {
      reset({});
    }
  }, [open, data]);

  useEffect(() => {
    if (open && linkType === 'user') {
      callGet(`${apiList.admin}/user`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const options = items.map((item) => ({
            value: item.id,
            label: `${item.name}, ${item.username}`,
          }));

          setUsers(options);
        }
      });
    }
  }, [linkType]);

  const mainCategoryHandler = (value, onChange) => {
    onChange(value);

    if (value === 'SERVICE_CATEGORY_0') {
      categories.push({ value: 'SERVICE_CATEGORY_0', label: 'Нүүр' });

      setValue('categoryCode', 'SERVICE_CATEGORY_0');
    } else {
      setValue('categoryCode', '');

      fecthCategory(value);
    }
  };

  const onClose = () => {
    reset({});
    setOpen(false);
    setLinkType('');
  };

  const saveHandler = () => {
    setIsLoading(true);

    let _banner = banner;

    if (getValues('image')) {
      _banner = getValues('image');
    }

    const formData = new FormData();

    data?.id && formData.append('id', data.id);

    watch('parentCategoryCode') === 'SERVICE_CATEGORY_0'
      ? formData.append('category', 'SERVICE_CATEGORY_0')
      : formData.append('category', getValues('categoryCode'));

    formData.append('parentCategory', getValues('parentCategoryCode'));
    formData.append(
      'startDate',
      moment(getValues('startDate')).format(dateFormats.WITHOUT_TIME)
    );
    formData.append(
      'endDate',
      moment(getValues('endDate')).format(dateFormats.WITHOUT_TIME)
    );
    formData.append('sortOrder', getValues('sortOrder'));
    formData.append('image', _banner);

    if (linkType === 'url') {
      formData.append('link', getValues('link'));
    } else if (linkType === 'user') {
      formData.append('userId', getValues('userId'));
    }

    callPost(`${apiList.banner}/`, formData).then((res) => {
      if (res?.status) {
        onClose();
      }

      setIsLoading(false);
    });
  };

  return (
    <Modal
      title={`Баннер ${type}`}
      open={open}
      enableForm
      onOK={handleSubmit(saveHandler)}
      onClose={onClose}
    >
      <FormElement
        label='Ангилал'
        message={errors.parentCategoryCode?.message}
      >
        <Controller
          name='parentCategoryCode'
          control={control}
          defaultValue={watch('parentCategoryCode') ?? ''}
          render={({ field: { value, onChange } }) => (
            <span className='w-full'>
              <Select
                options={mainCatetories}
                value={value}
                alert={errors.parentCategoryCode}
                onChange={(sel) =>
                  mainCategoryHandler(sel && sel.value, onChange)
                }
              />
            </span>
          )}
        />
      </FormElement>

      <FormElement
        label='Дэд ангилал'
        message={errors.categoryCode?.message}
      >
        <Controller
          name='categoryCode'
          control={control}
          defaultValue={watch('categoryCode') ?? ''}
          render={({ field: { value, onChange } }) => (
            <span className='w-full'>
              <Select
                options={categories}
                value={value}
                alert={errors.categoryCode}
                disabled={watch('parentCategoryCode') === 'SERVICE_CATEGORY_0'}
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
          render={({ field: { value, onChange } }) => (
            <DatePicker
              value={value ? new Date(value) : null}
              minDate={new Date()}
              alert={errors.startDate}
              shownCleaner
              onChange={(date) => onChange(new Date(date))}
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
          render={({ field: { value, onChange } }) => (
            <DatePicker
              value={value ? new Date(value) : null}
              minDate={watch('startDate')}
              alert={errors.endDate}
              shownCleaner
              onChange={(date) => onChange(new Date(date))}
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Линкийн төрөл'
        hideAsterisk
      >
        <div className='flex gap-4'>
          <RadioButton
            id='url'
            name='link_type'
            label='Линк'
            value='url'
            checked={linkType === 'url'}
            onChange={(e) => setLinkType(e.target.value)}
          />

          <RadioButton
            id='user'
            name='link_type'
            label='Харилцагч'
            value='user'
            checked={linkType === 'user'}
            onChange={(e) => setLinkType(e.target.value)}
          />
        </div>
      </FormElement>

      {linkType === 'url' && (
        <FormElement
          message={errors.link?.message}
          hideAsterisk
          shownInputAsterrisk
        >
          <Controller
            name='link'
            control={control}
            defaultValue={watch('link') ?? ''}
            render={({ field }) => (
              <input
                className={['w-full', errors.name ? 'alert_input' : ''].join(
                  ' '
                )}
                placeholder='Линк бичих'
                {...field}
              />
            )}
          />
        </FormElement>
      )}

      {linkType === 'user' && (
        <FormElement
          message={errors.userId?.message}
          hideAsterisk
          shownInputAsterrisk
        >
          <Controller
            name='userId'
            control={control}
            defaultValue={watch('userId') ?? ''}
            render={({ field: { value, onChange } }) => (
              <span className='w-full'>
                <Select
                  placeholder='Харилцагч сонгох/хайх'
                  options={users}
                  value={value}
                  alert={errors.userId}
                  onChange={(sel) => onChange(sel && sel.value)}
                />
              </span>
            )}
          />
        </FormElement>
      )}

      <FormElement
        label='Дараалал'
        message={errors.sortOrder?.message}
      >
        <Controller
          name='sortOrder'
          control={control}
          defaultValue={watch('sortOrder')}
          render={({ field: { value, onChange } }) => (
            <input
              className={['w-full', errors.number ? 'alert_input' : ''].join(
                ' '
              )}
              type='number'
              value={value ?? ''}
              onChange={onChange}
            />
          )}
        />
      </FormElement>

      <FormElement
        message={errors.image?.message}
        hideAsterisk
        shownInputAsterrisk
      >
        <Controller
          name='image'
          control={control}
          defaultValue={watch('image') ?? ''}
          render={({ field: { onChange } }) => (
            <PhotoUploader
              initial={banner}
              aspect={24 / 10}
              center
              getUploadedIMG={(file) => onChange(file)}
            />
          )}
        />
      </FormElement>
    </Modal>
  );
};

export default ActionApp;
