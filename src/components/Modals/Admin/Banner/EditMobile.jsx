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
import { useMainContext } from '@/context/MainContext';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';

const schema = Yup.object({
  main_category: Yup.string().required('Ангилалаа оруулна уу'),
  category: Yup.string().required('Дэд ангилалаа оруулна уу'),
  start_date: Yup.string().required('Эхлэх хугацаагаа оруулна уу'),
  end_date: Yup.string().required('Дуусах хугацаагаа оруулна уу'),
  link_url: Yup.string().required('Линкээ оруулна уу'),
  link_user: Yup.string().required('Хэрэглэгчээ оруулна уу'),
  sort_order: Yup.string().required('Дараалалаа оруулна уу'),
  banner: Yup.string().required('Баннераа оруулна уу'),
});

const EditMobile = ({ type, data, open, setOpen }) => {
  const { setReload } = useMainContext();

  const [mainCatetories, setMainCategories] = useState([]);
  const [choseMainCate, setChoseMainCate] = useState([]);
  const [cateCategories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [linkType, setLinkType] = useState('');
  const [uploadFile, setUploadFile] = useState();

  const {
    formState: { errors },
    control,
    getValues,
    setValue,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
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
    }
  }, [open, linkType]);

  const mainCategoryHandler = (value) => {
    setValue('main_category', value);
    setChoseMainCate(value);

    setValue('category');

    if (value !== 'HOME') {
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

  const beforeCropUpload = (file, beforeType) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';

    if (!isJpgOrPng) {
      switch (beforeType) {
        case 'crop':
          message.error('Формат нь PNG/JPG/JPEG байх ёстой!');
          break;
        case 'upload':
          setUploadFile(null);
          break;
        default:
          return false;
      }

      return false; /*↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓*/
      /* Zuragnii format buruu bval:
          beforeCrop - Crop modal garch irehgui
          beforeUpload - Zurag upload hiigdehgui */
    }

    const isLimit5M = file.size / 1024 / 1024 < 5;

    if (!isLimit5M) {
      switch (beforeType) {
        case 'crop':
          message.error('Багтаамж нь ихдээ 5MB байх ёстой!');
          break;
        case 'upload':
          setUploadFile(null);
          break;
        default:
          return false;
      }

      return false; /*↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓*/
      /* Zuragnii size 5MB-ees ih bval:
          beforeCrop - Crop modal garch irehgui
          beforeUpload - Zurag upload hiigdehgui */
    }
  };

  const onClose = () => {
    setOpen(false);
    reset();
  };

  const saveHandler = async () => {
    setReload(true);

    let _banner;

    if (uploadFile) {
      _banner = uploadFile;
    } else {
      _banner = getValues('banner');
    }

    const formData = new FormData();

    id && formData.append('id', id);

    selectedMainCate === 'HOME'
      ? formData.append('category', 'HOME')
      : formData.append('category', getValues('category'));

    formData.append('parentCategory', getValues('main_category'));
    formData.append(
      'startDate',
      moment(getValues('start_date')).format(dateFormats.WITHOUT_TIME)
    );
    formData.append(
      'endDate',
      moment(getValues('end_date')).format(dateFormats.WITHOUT_TIME)
    );
    formData.append('sortOrder', getValues('sort_order'));
    formData.append('image', _banner);

    callPost(`${apiList.banner}/`, formData).then((res) => {
      if (res?.status) {
        onClose();
      }

      setReload(false);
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
        message={errors.main_category?.message}
      >
        <Controller
          name='main_category'
          control={control}
          defaultValue={data && data.main_category}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={mainCatetories}
                value={value}
                alert={errors.main_category}
                hiddenClear
                onChange={(opt) => mainCategoryHandler(opt && opt.value)}
              />
            </span>
          )}
        />
      </FormElement>

      <FormElement
        label='Дэд ангилал'
        message={errors.main_category?.message}
      >
        <Controller
          name='category'
          control={control}
          defaultValue={data && data.category}
          render={({ field: { onChange, value } }) => (
            <span className='w-full'>
              <Select
                options={cateCategories}
                value={value}
                alert={errors.category}
                disabled={choseMainCate === 'HOME'}
                hiddenClear
                onChange={(opt) => onChange(opt && opt.value)}
              />
            </span>
          )}
        />
      </FormElement>

      <FormElement
        label='Эхлэх хугацаа'
        message={errors.start_date?.message}
      >
        <Controller
          name='start_date'
          control={control}
          defaultValue={data?.startDate ? new Date(data.startDate) : null}
          render={({ field: { onChange, value } }) => (
            <DatePicker
              value={value}
              alert={errors.start_date}
              onChange={onChange}
              shownCleaner
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Дуусах хугацаа'
        message={errors.end_date?.message}
      >
        <Controller
          name='end_date'
          control={control}
          defaultValue={data?.endDate ? new Date(data.endDate) : null}
          render={({ field: { onChange, value } }) => (
            <DatePicker
              value={value}
              alert={errors.end_date}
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

      {linkType === 'url' && <input placeholder='Линк бичих' />}

      {linkType === 'user' && (
        <Select
          placeholder='Харилцагч сонгох/хайх'
          options={users}
          hiddenClear
          onChange={(opt) => onChange(opt && opt.value)}
        />
      )}

      <FormElement
        label='Дараалал'
        message={errors.sort_order?.message}
      >
        <Controller
          name='sort_order'
          control={control}
          defaultValue={data && data.sort_order}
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
          defaultValue={data && data.banner}
          render={({ field }) => <PhotoUploader />}
        />
      </FormElement>
    </Modal>
  );
};

export default EditMobile;
