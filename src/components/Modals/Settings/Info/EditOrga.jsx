'use client';

import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { SiFacebook, SiInstagram } from 'react-icons/si';
import { PiGlobeLight } from 'react-icons/pi';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { createUUID, getIfEmpty, phoneOnChange } from '@/lib/helper';
import {
  facebookRegex,
  instagramRegex,
  onlyNumberRegex,
  webRegex,
} from '@/lib/regex';
import {
  FormElement,
  InputAddon,
  Modal,
  PhotoUploader,
  Select,
  Textarea,
} from '@/ui';
import { LinkIcon } from '@/utils/icons';
import { useMainContext } from '@/context/MainContext';
import { apiList, callGet, callPatch, callPost } from '@/axios/api';

// SSR-с зайлсхийхийн тулд dynamic import ашиглана
const FindLocation = dynamic(() => import('@/components/iMap/FindLocation'), {
  ssr: false,
});

const schema = Yup.object({
  cover: Yup.string().required('Ковер зургаа оруулна уу'),
  profile: Yup.string().required('Логогоо оруулна уу'),
  name: Yup.string().required('Байгууллагын нэрээ оруулна уу'),
  slug: Yup.string()
    .required('Байгууллагын холбоосоо оруулна уу')
    .matches(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      `Дараах дүрмийг мөрдөн бичнэ үү:
        · Латин жижиг үсэг (a~z),
        · Үгийн дунд хасах тэмдэг (-),
        · Тоо (0~9)`
    ),
  phoneNumber: Yup.string()
    .required('Утасны дугаараа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  additionalPhone: Yup.lazy((value) =>
    value
      ? Yup.string().matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg)
      : Yup.mixed().notRequired()
  ),
  categoryName: Yup.string().required('Үйл ажиллагааны төрлөө оруулна уу'),
  operatingYears: Yup.string().required('Ажилласан жилээ оруулна уу'),
  fbLink: Yup.string()
    .notRequired()
    .transform((val) => val || null)
    .matches(facebookRegex.regex, facebookRegex.msg),
  igLink: Yup.string()
    .notRequired()
    .transform((val) => val || null)
    .matches(instagramRegex.regex, instagramRegex.msg),
  webSite: Yup.string()
    .notRequired()
    .transform((val) => val || null)
    .matches(webRegex.regex, webRegex.msg),
  introduction: Yup.string(),
  aimag: Yup.string().required('Хот/Аймагаа оруулна уу'),
  soumDuureg: Yup.string().required('Дүүрэг/Сумаа оруулна уу'),
  bagKhoroo: Yup.string().required('Хороо/Багаа оруулна уу'),
  bairToot: Yup.string().required('Байр, тоотоо оруулна уу'),
  detail: null,
  imap_location: Yup.object().required('Байршилаа оруулна уу'),
});

const convertToSlug = (value) => {
  const cyrillicToLatinMap = {
    а: 'a',
    б: 'b',
    в: 'v',
    г: 'g',
    д: 'd',
    е: 'e',
    ё: 'yo',
    ж: 'j',
    з: 'z',
    и: 'i',
    й: 'i',
    к: 'k',
    л: 'l',
    м: 'm',
    н: 'n',
    о: 'o',
    ө: 'u',
    п: 'p',
    р: 'r',
    с: 's',
    т: 't',
    у: 'u',
    ү: 'u',
    ф: 'f',
    х: 'h',
    ц: 'ts',
    ч: 'ch',
    ш: 'sh',
    щ: 'sh',
    ъ: 'i',
    ы: 'ii',
    ь: 'i',
    э: 'e',
    ю: 'yu',
    я: 'ya',
  };

  let slug = '';

  if (value) {
    slug = String(value)
      .toLowerCase()
      .split('')
      .map((char) => cyrillicToLatinMap[char] || char)
      .join('')
      .replace(/[^a-z0-9]+/g, '-') // орлуулах
      .replace(/^-+|-+$/g, ''); // эхэнд болон төгсгөлд байгаа тусгай тэмдэгт, хоосон зайг арилгах
  }

  return slug;
};

const EditOrga = ({ data, open, setOpen }) => {
  const { setReload, fetchUserStatus } = useMainContext();

  const [logo, setLogo] = useState('');
  const [cover, setCover] = useState('');
  const [categoryList, setCategoryList] = useState([]);
  const [aimagList, setAimagList] = useState([]);
  const [changedAimag, setChangedAimag] = useState(false);
  const [duuregList, setDuuregList] = useState([]);
  const [horooList, setHorooList] = useState([]);
  const [openMap, setOpenMap] = useState(false);

  const {
    formState: { errors },
    control,
    watch,
    getValues,
    setValue,
    setError,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (open) {
      callGet(`${apiList.ref}filters=["parent_code","AIMAG"]`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const _options = items.map((item) => ({
            value: item.code,
            label: item.name,
          }));

          setAimagList(_options);
        }
      });
    }
  }, [open]);

  const getDataHandler = useCallback(async () => {
    const getListValue = (value, list) => {
      if (value && list?.length > 0) {
        const find = list.find((item) => item.label === value);

        return find ? find.value : null;
      }
    };

    const aimagRes = await callGet(
      `${apiList.ref}filters=["parent_code","AIMAG"]`
    );
    const _aimagList = aimagRes?.items?.map((item) => ({
      value: item.code,
      label: item.name,
    }));
    const aimagCode = getListValue(data?.aimag, _aimagList);

    const duuregRes = await callGet(
      `${apiList.ref}filters=["parent_code", "${aimagCode}"]`
    );
    const _duuregList = duuregRes?.items?.map((item) => ({
      value: item.code,
      label: item.name,
    }));
    const duuregCode = getListValue(data?.soumDuureg, _duuregList);

    const horooRes = await callGet(
      `${apiList.ref}filters=["parent_code", "${duuregCode}"]`
    );
    const _horooList = horooRes?.items?.map((item) => ({
      value: item.code,
      label: item.name,
    }));
    const horooCode = getListValue(data?.bagKhoroo, _horooList);

    let DATA = {
      ...data,
      slug: data?.slug ? data.slug : convertToSlug(data?.name),
      aimag: aimagCode,
      soumDuureg: duuregCode,
      bagKhoroo: horooCode,
    };

    let _latitude = data?.latitude;
    let _longitude = data?.longitude;

    if (
      !data?.latitude ||
      data?.latitude === 'undefined' ||
      data?.latitude === 'null'
    ) {
      _latitude = null;
    }

    if (
      !data?.longitude ||
      data?.longitude === 'undefined' ||
      data?.longitude === 'null'
    ) {
      _longitude = null;
    }

    if (_latitude && _longitude) {
      DATA = {
        ...DATA,
        imap_location: {
          lt: _latitude,
          lng: _longitude,
        },
      };
    }

    setLogo(data?.profile);
    setCover(data?.cover);
    reset(DATA);

    setDuuregList(_duuregList);
    setHorooList(_horooList);
  }, [data]);

  useEffect(() => {
    if (open) {
      getDataHandler();

      callGet(`${apiList.ref}filters=["parent_code", "OPERATION_TYPE"]`).then(
        (res) => {
          if (res?.items?.length > 0) {
            const { items } = res;

            const _options = items.map((item) => ({
              value: item.code,
              label: item.name,
            }));

            setCategoryList(_options);
          }
        }
      );
    }
  }, [open, getDataHandler]);

  const setSubOptions = (setOptions, setSubOptions, code) => {
    callGet(`${apiList.ref}filters=["parent_code", "${code}"]`).then((res) => {
      if (res?.items?.length > 0) {
        const { items } = res;

        const _options = items.map((item) => ({
          value: item.code,
          label: item.name,
        }));

        setOptions(_options);
        setSubOptions && setSubOptions([]);

        setChangedAimag(false);
      }
    });
  };

  const aimagOnChange = (selected, onChange) => {
    setChangedAimag(true);

    setDuuregList([]);
    setHorooList([]);

    onChange(selected.value);
    setValue('soumDuureg', '');
    setValue('bagKhoroo', '');

    setSubOptions(setDuuregList, setHorooList, selected.value);
  };

  const duuregOnChange = (selected, onChange) => {
    setHorooList([]);

    onChange(selected.value);
    setValue('bagKhoroo', '');

    setSubOptions(setHorooList, null, selected.value);
  };

  const onClose = () => {
    reset({});
    setOpen(false);
  };

  const saveMapOnClick = async () => {
    setOpenMap(false);

    const FindLocation = await import('@/components/iMap/FindLocation');
    const latlng = FindLocation.getLocation();

    setValue('imap_location', {
      lt: latlng?.lat,
      lng: latlng?.lng,
    });

    setError('imap_location');
  };

  const saveOnSubmit = () => {
    setReload(true);

    const formData = new FormData();

    const _cover = getValues('cover') ? getValues('cover') : cover;
    const _phone = getValues('phoneNumber') ? getValues('phoneNumber') : '';
    const _addPhone = getValues('additionalPhone')
      ? getValues('additionalPhone')
      : '';
    const _web = getValues('webSite') ? getValues('webSite') : '';
    const _intro = getValues('introduction') ? getValues('introduction') : '';
    const _detail = getValues('detail') ? getValues('detail') : '';

    formData.append('profile', getValues('profile'));
    formData.append('cover', _cover);
    formData.append('name', getValues('name'));
    formData.append('slug', getValues('slug'));
    formData.append('phoneNumber', _phone);
    formData.append('additionalPhone', _addPhone);
    formData.append('categoryName', getValues('categoryName'));
    formData.append('operatingYears', getValues('operatingYears'));
    formData.append('fbLink', getValues('fbLink'));
    formData.append('igLink', getValues('igLink'));
    formData.append('webSite', _web);
    formData.append('introduction', _intro);
    formData.append('aimag', getValues('aimag'));
    formData.append('soumDuureg', getValues('soumDuureg'));
    formData.append('bagKhoroo', getValues('bagKhoroo'));
    formData.append('bairToot', getValues('bairToot'));
    formData.append('detail', _detail);
    formData.append('latitude', getValues('imap_location').lt);
    formData.append('longitude', getValues('imap_location').lng);

    if (data) {
      callPatch(`${apiList.info}/`, formData).then((res) => {
        if (res?.status) {
          onClose();
        }

        setReload(false);
      });
    } else {
      callPost(`${apiList.info}/`, formData).then((res) => {
        if (res?.status) {
          fetchUserStatus();
          onClose();
        }

        setReload(false);
      });
    }
  };

  return (
    <Modal
      width={800}
      title='Ажлын газрын мэдээлэл засах'
      open={open}
      enableForm
      titleLeft
      onOK={handleSubmit(saveOnSubmit)}
      onClose={onClose}
    >
      <Modal
        key={createUUID()}
        title='Байршил сонгох'
        open={openMap}
        widthFit
        okText='Сонгох'
        noCloseIcon
        onOK={saveMapOnClick}
        onCancel={() => setOpenMap(false)}
      >
        {openMap && <FindLocation />}
      </Modal>

      <div className='grid sm:grid-cols-2 gap-4.5 sm:gap-8 mb-2'>
        <span className='h-fit mx-auto sm:mx-0'>
          <FormElement
            label='Лого'
            message={errors.profile?.message}
          >
            <Controller
              name='profile'
              control={control}
              defaultValue={watch('profile') ?? ''}
              render={({ field: { onChange } }) => (
                <PhotoUploader
                  className='w-16 h-16'
                  initial={logo}
                  avatar
                  getUploadedIMG={(val) => onChange(val)}
                />
              )}
            />
          </FormElement>
        </span>

        <span className='h-fit mx-auto sm:mx-0'>
          <FormElement
            label='Ковер зураг'
            message={errors.cover?.message}
          >
            <Controller
              name='cover'
              control={control}
              defaultValue={watch('cover') ?? ''}
              render={({ field: { onChange } }) => (
                <PhotoUploader
                  className='w-80'
                  initial={cover}
                  aspect={16 / 9}
                  getUploadedIMG={(val) => onChange(val)}
                />
              )}
            />
          </FormElement>
        </span>
      </div>

      <div className='flex flex-col gap-3'>
        <b className='text-primary -mb-2'>Үндсэн мэдээлэл</b>

        <span className='grid sm:grid-cols-2 gap-3 sm:gap-8'>
          <FormElement
            label='Байгууллагын нэр'
            message={errors.name?.message}
          >
            <Controller
              name='name'
              control={control}
              defaultValue={watch('name') ?? ''}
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

          <FormElement
            label='Байгууллагын холбоос'
            message={errors.slug?.message}
          >
            <Controller
              name='slug'
              control={control}
              defaultValue={watch('slug')}
              render={({ field: { value, onChange } }) => (
                <InputAddon
                  before={<LinkIcon size={20} />}
                  value={value || convertToSlug(watch('name'))}
                  alert={errors.webSite}
                  onChange={onChange}
                />
              )}
            />
          </FormElement>
        </span>

        <span className='grid sm:grid-cols-2 gap-3 sm:gap-8'>
          <FormElement
            label='Үндсэн утасны дугаар'
            message={errors.phoneNumber?.message}
          >
            <Controller
              name='phoneNumber'
              control={control}
              defaultValue={watch('phoneNumber') ?? ''}
              render={({ field: { value, onChange } }) => (
                <input
                  className={[
                    'w-full',
                    errors.phoneNumber ? 'alert_input' : '',
                  ].join(' ')}
                  value={value}
                  onChange={(e) => phoneOnChange(e, onChange)}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Нэмэлт утасны дугаар'
            message={errors.additionalPhone?.message}
            hideAsterisk
          >
            <Controller
              name='additionalPhone'
              control={control}
              defaultValue={watch('additionalPhone') ?? ''}
              render={({ field: { value, onChange } }) => (
                <input
                  className={[
                    'w-full',
                    errors.additionalPhone ? 'alert_input' : '',
                  ].join(' ')}
                  value={value}
                  onChange={(e) => phoneOnChange(e, onChange)}
                />
              )}
            />
          </FormElement>
        </span>

        <span className='grid sm:grid-cols-2 gap-3 sm:gap-8'>
          <FormElement
            label='Үйл ажиллагааны төрөл'
            message={errors.categoryName?.message}
          >
            <Controller
              name='categoryName'
              control={control}
              render={({ field: { onChange } }) => (
                <Select
                  options={categoryList}
                  value={watch('categoryName')}
                  alert={errors.categoryName}
                  onChange={(sel) => onChange(sel && sel.value)}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Ажилласан жил'
            message={errors.operatingYears?.message}
          >
            <Controller
              name='operatingYears'
              control={control}
              defaultValue={watch('operatingYears') ?? ''}
              render={({ field }) => (
                <input
                  className={[
                    'w-full',
                    errors.operatingYears ? 'alert_input' : '',
                  ].join(' ')}
                  type='number'
                  {...field}
                />
              )}
            />
          </FormElement>
        </span>

        <span className='grid sm:grid-cols-2 gap-3 sm:gap-8'>
          <FormElement
            label='Facebook линк'
            message={errors.fbLink?.message}
            hideAsterisk
          >
            <Controller
              name='fbLink'
              control={control}
              defaultValue={watch('fbLink') ?? ''}
              render={({ field: { value, onChange } }) => (
                <InputAddon
                  before={
                    <SiFacebook
                      size={16}
                      color='blue'
                    />
                  }
                  value={value}
                  alert={errors.fbLink}
                  onChange={onChange}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Instagram линк'
            message={errors.igLink?.message}
            hideAsterisk
          >
            <Controller
              name='igLink'
              control={control}
              defaultValue={watch('igLink') ?? ''}
              render={({ field: { value, onChange } }) => (
                <InputAddon
                  before={
                    <SiInstagram
                      size={16}
                      color='purple'
                    />
                  }
                  value={value}
                  alert={errors.igLink}
                  onChange={onChange}
                />
              )}
            />
          </FormElement>
        </span>

        <span className='grid sm:grid-cols-2 gap-3 sm:gap-8'>
          <FormElement
            label='Вебсайтын линк'
            message={errors.webSite?.message}
            hideAsterisk
          >
            <Controller
              name='webSite'
              control={control}
              defaultValue={watch('webSite') ?? ''}
              render={({ field: { value, onChange } }) => (
                <InputAddon
                  before={
                    <PiGlobeLight
                      size={20}
                      color='var(--primary-color)'
                    />
                  }
                  value={value}
                  alert={errors.webSite}
                  onChange={onChange}
                />
              )}
            />
          </FormElement>
        </span>

        <FormElement
          label='Танилцуулга'
          message={errors.introduction?.message}
          hideAsterisk
        >
          <Controller
            name='introduction'
            control={control}
            defaultValue={watch('introduction')}
            render={({ field: { value, onChange } }) => (
              <Textarea
                className='w-full'
                rows={6}
                value={value}
                maxLength={300}
                shownCount
                onChange={onChange}
              />
            )}
          />
        </FormElement>
      </div>

      <div className='flex flex-col gap-3'>
        <b className='text-primary -mb-2'>Хаягийн мэдээлэл</b>

        <span className='grid sm:grid-cols-2 gap-3 sm:gap-8'>
          <FormElement
            label='Хот/Аймаг'
            message={errors.aimag?.message}
          >
            <Controller
              name='aimag'
              control={control}
              render={({ field: { onChange } }) => (
                <Select
                  options={aimagList}
                  value={watch('aimag')}
                  alert={errors.aimag}
                  onChange={(sel) => aimagOnChange(sel, onChange)}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Дүүрэг/Сум'
            message={errors.soumDuureg?.message}
          >
            <Controller
              name='soumDuureg'
              control={control}
              render={({ field: { onChange } }) => (
                <Select
                  options={duuregList}
                  value={watch('soumDuureg')}
                  alert={errors.soumDuureg}
                  onChange={(sel) => duuregOnChange(sel, onChange)}
                />
              )}
            />
          </FormElement>
        </span>

        <span className='grid sm:grid-cols-2 gap-3 sm:gap-8'>
          <FormElement
            label='Хороо/Баг'
            message={errors.bagKhoroo?.message}
          >
            <Controller
              name='bagKhoroo'
              control={control}
              render={({ field: { onChange } }) =>
                changedAimag ? (
                  <Select disabled />
                ) : (
                  <Select
                    options={horooList}
                    value={watch('bagKhoroo')}
                    alert={errors.bagKhoroo}
                    onChange={(sel) => onChange(sel && sel.value)}
                  />
                )
              }
            />
          </FormElement>

          <FormElement
            label='Байр, Тоот'
            message={errors.bairToot?.message}
          >
            <Controller
              name='bairToot'
              control={control}
              defaultValue={watch('bairToot') ?? ''}
              render={({ field }) => (
                <input
                  className={[
                    'w-full',
                    errors.bairToot ? 'alert_input' : '',
                  ].join(' ')}
                  {...field}
                />
              )}
            />
          </FormElement>
        </span>

        <FormElement
          label='Хаягийн дэлгэрэнгүй'
          message={errors.detail?.message}
          hideAsterisk
        >
          <Controller
            name='detail'
            control={control}
            render={({ field }) => (
              <textarea
                className={['w-full', errors.detail ? 'alert_input' : ''].join(
                  ' '
                )}
                rows={4}
                {...field}
              />
            )}
          />
        </FormElement>
      </div>

      <FormElement
        label='Байршил'
        message={errors.imap_location?.message}
      >
        <div className='w-full flex flex-col gap-1'>
          <button
            className='normal_btn w-full rounded-full'
            type='button'
            onClick={() => setOpenMap(true)}
          >
            Газрын зургаас сонгох
          </button>

          <ul className='text-sm mt-2'>
            <li>Өргөрөг: {getIfEmpty(watch('imap_location')?.lt)}</li>
            <li>Уртраг: {getIfEmpty(watch('imap_location')?.lng)}</li>
          </ul>
        </div>
      </FormElement>
    </Modal>
  );
};

export default EditOrga;
