'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import {
  PhotoUploader,
  Modal,
  FormElement,
  Select,
  DatePicker,
  RadioButton,
} from '@/ui';
import { apiList, callGet, callPost } from '@/axios/api';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';

const schema = (linkType) =>
  Yup.object({
    parentCategory: Yup.string().required('Ангилалаа оруулна уу'),
    category: Yup.string().required('Дэд ангилалаа оруулна уу'),
    startDate: Yup.string().required('Эхлэх хугацаагаа оруулна уу'),
    endDate: Yup.string().required('Дуусах хугацаагаа оруулна уу'),
    link_url:
      linkType === 'url' ? Yup.string().required('Линкээ оруулна уу') : null,
    link_user:
      linkType === 'user'
        ? Yup.string().required('Хэрэглэгчээ оруулна уу')
        : null,
    sortOrder: Yup.string().required('Дараалалаа оруулна уу'),
    banner: Yup.string().required('Баннераа оруулна уу'),
  });

const ActionApp = ({ type, data, open, setIsLoading, setOpen }) => {
  const [mainCatetories, setMainCategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [linkType, setLinkType] = useState('');
  const [banner, setBanner] = useState();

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

  useEffect(() => {
    if (open) {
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

            setMainCategories(_options);
          }
        }
      );

      linkType === 'user' &&
        callGet(`${apiList.admin}/user`).then((res) => {
          if (res?.items?.length > 0) {
            const { items } = res;

            const _options = items.map((item) => ({
              value: `${item.id}, ${item.name}, ${item.username}`,
              label: `${item.name}, ${item.username}`,
            }));

            setUsers(_options);
          }
        });
    } else {
      reset({});
    }
  }, [open, linkType]);

  const mainCategoryHandler = (value, onChange) => {
    onChange(value);

    if (value === 'HOME') {
      categories.push({ value: 'HOME', label: 'Нүүр' });

      setValue('category', 'HOME');
    } else {
      setValue('category', '');

      callGet(`${apiList.ref}filters=["parent_code", "${value}"]`).then(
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
    }
  };

  const linkTypeOnChange = (e) => {
    setLinkType(e.target.value);
  };

  const onClose = () => {
    reset({});
    setOpen(false);
  };

  const saveHandler = () => {
    setIsLoading(true);

    let _banner = banner;

    if (getValues('banner')) {
      _banner = getValues('banner');
    }

    const formData = new FormData();

    data?.id && formData.append('id', data.id);

    watch('parentCategory') === 'HOME'
      ? formData.append('category', 'HOME')
      : formData.append('category', getValues('category'));

    formData.append('parentCategory', getValues('parentCategory'));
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
      scrolling
      onOK={handleSubmit(saveHandler)}
      onClose={onClose}
    >
      <FormElement
        label='Ангилал'
        message={errors.parentCategory?.message}
      >
        <Controller
          name='parentCategory'
          control={control}
          defaultValue={watch('parentCategory') ?? ''}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={mainCatetories}
                value={value}
                alert={errors.parentCategory}
                hiddenClear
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
        message={errors.category?.message}
      >
        <Controller
          name='category'
          control={control}
          defaultValue={watch('category') ?? ''}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={categories}
                value={value}
                alert={errors.category}
                disabled={watch('parentCategory') === 'HOME'}
                hiddenClear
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
          defaultValue={
            watch('startDate') ? new Date(watch('startDate')) : null
          }
          render={({ field: { onChange, value } }) => (
            <DatePicker
              value={value}
              alert={errors.startDate}
              onChange={onChange}
              shownCleaner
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
          defaultValue={watch('endDate') ? new Date(watch('endDate')) : null}
          render={({ field: { onChange, value } }) => (
            <DatePicker
              value={value}
              alert={errors.endDate}
              onChange={onChange}
              shownCleaner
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
            defaultChecked={linkType === 'url'}
            onChange={linkTypeOnChange}
          />

          <RadioButton
            id='user'
            name='link_type'
            label='Харилцагч'
            value='user'
            defaultChecked={linkType === 'user'}
            onChange={linkTypeOnChange}
          />
        </div>
      </FormElement>

      {linkType === 'url' && (
        <FormElement
          message={errors.link_url?.message}
          hideAsterisk
          shownInputAsterrisk
        >
          <Controller
            name='link_url'
            control={control}
            defaultValue={watch('link_url') ?? ''}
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
          message={errors.link_user?.message}
          hideAsterisk
          shownInputAsterrisk
        >
          <Controller
            name='link_user'
            control={control}
            defaultValue={watch('link_user') ?? ''}
            render={({ field: { onChange, value } }) => (
              <span className='w-full'>
                <Select
                  placeholder='Харилцагч сонгох/хайх'
                  options={users}
                  value={value}
                  alert={errors.link_user}
                  hiddenClear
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
          render={({ field }) => (
            <input
              className={['w-full', errors.number ? 'alert_input' : ''].join(
                ' '
              )}
              type='number'
              {...field}
            />
          )}
        />
      </FormElement>

      <FormElement
        message={errors.banner?.message}
        hideAsterisk
        shownInputAsterrisk
      >
        <Controller
          name='banner'
          control={control}
          defaultValue={watch('banner')}
          render={({ field: { onChange } }) => (
            <PhotoUploader
              initial={banner}
              aspect={24 / 10}
              center
              getUploadedIMG={(val) => onChange(val)}
            />
          )}
        />
      </FormElement>
    </Modal>
  );
};

export default ActionApp;
