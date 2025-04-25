'use client';

import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { SiFacebook, SiInstagram, SiLinkedin, SiX } from 'react-icons/si';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { createUUID, getIfEmpty } from '@/lib/helper';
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
import { useMainContext } from '@/context/MainContext';
import { apiList, callGet, callPatch, callPost } from '@/axios/api';
import { LinkIcon } from '@/utils/icons';

const FindLocation = dynamic(() => import('@/components/iMap/FindLocation'));

const schema = Yup.object({
  profile: Yup.string().required('Зурагаа оруулна уу'),
  firstname: Yup.string().required('Овогоо оруулна уу'),
  lastname: Yup.string().required('Нэрээ оруулна уу'),
  phoneNumber: Yup.string()
    .required('Ажлын утсаа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  position: Yup.string().required('Мэргэжилээ оруулна уу'),
  introduction: Yup.string(),
  webSite: Yup.string()
    .notRequired()
    .transform((val) => val || null)
    .matches(webRegex.regex, webRegex.msg),
  lnLink: Yup.string()
    .notRequired()
    .transform((val) => val || null)
    .matches(webRegex.regex, webRegex.msg),
  trLink: Yup.string()
    .notRequired()
    .transform((val) => val || null)
    .matches(webRegex.regex, webRegex.msg),
  fbLink: Yup.string()
    .notRequired()
    .transform((val) => val || null)
    .matches(facebookRegex.regex, facebookRegex.msg),
  igLink: Yup.string()
    .notRequired()
    .transform((val) => val || null)
    .matches(instagramRegex.regex, instagramRegex.msg),
  aimag: Yup.string().required('Хот/Аймагаа оруулна уу'),
  soumDuureg: Yup.string().required('Дүүрэг/Сумаа оруулна уу'),
  bagKhoroo: Yup.string().required('Хороо/Багаа оруулна уу'),
  bairToot: Yup.string().required('Байр, тоотоо оруулна уу'),
  detail: Yup.string(),
  imap_location: Yup.object().required('Байршилаа оруулна уу'),
});

const EditCeo = ({ data, open, setOpen }) => {
  const { setReload, fetchUserStatus } = useMainContext();

  const [profile, setProfile] = useState('');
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

    setProfile(data?.profile);
    reset(DATA);

    setDuuregList(_duuregList);
    setHorooList(_horooList);
  }, [data]);

  useEffect(() => {
    if (open) {
      getDataHandler();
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
    // setReload(true);

    const formData = new FormData();

    const _phone = getValues('phoneNumber') ? getValues('phoneNumber') : '';
    const _web = getValues('webSite') ? getValues('webSite') : '';
    const _intro = getValues('introduction') ? getValues('introduction') : '';
    const _detail = getValues('detail') ? getValues('detail') : '';

    formData.append('profile', getValues('profile'));
    formData.append('firstname', getValues('firstname'));
    formData.append('lastname', getValues('lastname'));
    formData.append('phoneNumber', _phone);
    formData.append('position', getValues('position'));
    formData.append('introduction', _intro);
    formData.append('webSite', _web);
    formData.append('lnLink', getValues('lnLink'));
    formData.append('trLink', getValues('trLink'));
    formData.append('fbLink', getValues('fbLink'));
    formData.append('igLink', getValues('igLink'));
    formData.append('aimag', getValues('aimag'));
    formData.append('soumDuureg', getValues('soumDuureg'));
    formData.append('bagKhoroo', getValues('bagKhoroo'));
    formData.append('bairToot', getValues('bairToot'));
    formData.append('detail', _detail);
    formData.append('latitude', getValues('imap_location').lt);
    formData.append('longitude', getValues('imap_location').lng);

    // if (data) {
    //   callPatch(`${apiList.info}/`, formData).then((res) => {
    //     if (res?.status) {
    //       onClose();
    //     }

    //     setReload(false);
    //   });
    // } else {
    //   callPost(`${apiList.info}/`, formData).then((res) => {
    //     if (res?.status) {
    //       fetchUserStatus();
    //       onClose();
    //     }

    //     setReload(false);
    //   });
    // }
  };

  return (
    <Modal
      width={800}
      title='Хувийн мэдээлэл засах'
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
            label='Профайл зураг'
            message={errors.profile?.message}
          >
            <Controller
              name='profile'
              control={control}
              defaultValue={watch('profile') ?? ''}
              render={({ field: { onChange } }) => (
                <PhotoUploader
                  className='w-16 h-16'
                  initial={profile}
                  avatar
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
            label='Овог'
            message={errors.lastname?.message}
          >
            <Controller
              name='lastname'
              control={control}
              defaultValue={watch('lastname') ?? ''}
              render={({ field }) => (
                <input
                  className={[
                    'w-full',
                    errors.lastname ? 'alert_input' : '',
                  ].join(' ')}
                  {...field}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Нэр'
            message={errors.firstname?.message}
          >
            <Controller
              name='firstname'
              control={control}
              defaultValue={watch('firstname') ?? ''}
              render={({ field }) => (
                <input
                  className={[
                    'w-full',
                    errors.firstname ? 'alert_input' : '',
                  ].join(' ')}
                  {...field}
                />
              )}
            />
          </FormElement>
        </span>

        <span className='grid sm:grid-cols-2 gap-3 sm:gap-8'>
          <FormElement
            label='Ажлын утас'
            message={errors.phoneNumber?.message}
          >
            <Controller
              name='phoneNumber'
              control={control}
              defaultValue={watch('phoneNumber') ?? ''}
              render={({ field }) => (
                <input
                  className={[
                    'w-full',
                    errors.phoneNumber ? 'alert_input' : '',
                  ].join(' ')}
                  {...field}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Мэргэжил'
            message={errors.position?.message}
          >
            <Controller
              name='position'
              control={control}
              defaultValue={watch('position') ?? ''}
              render={({ field }) => (
                <input
                  className={[
                    'w-full',
                    errors.position ? 'alert_input' : '',
                  ].join(' ')}
                  type='number'
                  {...field}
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
            render={({ field: { onChange, value } }) => (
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
              render={({ field: { onChange, value } }) => (
                <InputAddon
                  before={<LinkIcon size={20} />}
                  value={value}
                  alert={errors.webSite}
                  onChange={onChange}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Linkedin линк'
            message={errors.lnLink?.message}
            hideAsterisk
          >
            <Controller
              name='lnLink'
              control={control}
              defaultValue={watch('lnLink') ?? ''}
              render={({ field: { onChange, value } }) => (
                <InputAddon
                  before={
                    <SiLinkedin
                      size={16}
                      color='dodgerblue'
                    />
                  }
                  value={value}
                  alert={errors.fbLink}
                  onChange={onChange}
                />
              )}
            />
          </FormElement>
        </span>

        <span className='grid sm:grid-cols-2 gap-3 sm:gap-8'>
          <FormElement
            label='Twitter линк'
            message={errors.trLink?.message}
            hideAsterisk
          >
            <Controller
              name='trLink'
              control={control}
              defaultValue={watch('trLink') ?? ''}
              render={({ field: { onChange, value } }) => (
                <InputAddon
                  before={<SiX size={16} />}
                  value={value}
                  alert={errors.trLink}
                  onChange={onChange}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Facebook линк'
            message={errors.fbLink?.message}
            hideAsterisk
          >
            <Controller
              name='fbLink'
              control={control}
              defaultValue={watch('fbLink') ?? ''}
              render={({ field: { onChange, value } }) => (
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
        </span>

        <span className='grid sm:grid-cols-2 gap-3 sm:gap-8'>
          <FormElement
            label='Instagram линк'
            message={errors.igLink?.message}
            hideAsterisk
          >
            <Controller
              name='igLink'
              control={control}
              defaultValue={watch('igLink') ?? ''}
              render={({ field: { onChange, value } }) => (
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

export default EditCeo;
