'use client';

import { useCallback, useEffect, useState } from 'react';
import moment from 'moment';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, Modal, Photo, Select, Textarea } from '@/ui';
import { apiList, callGet } from '@/axios/api';

const schema = Yup.object({
  logo: Yup.string().required('Логогоо оруулна уу'),
  name: Yup.string().required('Салбарын нэрээ оруулна уу'),
  phone_number: Yup.string(),
  category_name: Yup.string().required('Үйл ажиллагааны төрлөө оруулна уу'),
  operating_years: Yup.string().required('Ажилласан жилээ оруулна уу'),
  fb_link: Yup.string(),
  ig_link: Yup.string(),
  web_link: Yup.string(),
  introduction: Yup.string(),
  aimag: Yup.string().required('Хот/Аймагаа оруулна уу'),
  soum_duureg: Yup.string().required('Дүүрэг/Сумаа оруулна уу'),
  bag_horoo: Yup.string().required('Хороо/Багаа оруулна уу'),
  bair_toot: Yup.string().required('Байр, тоотоо оруулна уу'),
  detail: Yup.string(),
  imap_location: Yup.string().required('Байршилаа оруулна уу'),
});

const EditOrgaInfo = ({ open, setOpen }) => {
  const [data, setData] = useState(null);
  const [categoryList, setCategoryList] = useState([]);
  const [shownOtherType, setShownOtherType] = useState(false);
  const [aimagList, setAimagList] = useState([]);
  const [duuregList, setDuuregList] = useState([]);
  const [horooList, setHorooList] = useState([]);
  const [visibleMap, setVisibleMap] = useState(false);
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');

  const {
    formState: { errors },
    register,
    getValues,
    setValue,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const fetchCategoryList = useCallback(() => {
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
  }, []);

  const fecthAimagList = useCallback(() => {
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
  }, []);

  const fetchDuuregList = useCallback(() => {
    if (getValues('aimag')) {
      const find = aimagList.find((item) => item.label === getValues('aimag'));
      const aimagCode = find.value;

      callGet(`${apiList.ref}filters=["parent_code", "${aimagCode}"]`).then(
        (res) => {
          if (res?.items?.length > 0) {
            const { items } = res;

            const _options = items.map((item) => ({
              value: item.code,
              label: item.name,
            }));

            setDuuregList(_options);
          }
        }
      );
    }
  }, []);

  const fetchHorooList = useCallback(() => {
    if (getValues('bag_horoo')) {
      callGet(
        `${apiList.ref}filters=["parent_code", "${getValues('bag_horoo')}"]`
      ).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          const _options = items.map((item) => ({
            value: item.code,
            label: item.name,
          }));
          setHorooList(_options);
        }
      });
    }
  }, [getValues]);

  useEffect(() => {
    if (open) {
      callGet(`${apiList.info}/`).then((res) => {
        if (res?.status) {
          const { data } = res;

          setData(data);

          setValue('name', data?.name);
          setValue('phone_number', data?.phoneNumber);
          setValue('category_name', data?.categoryName);
          setValue('operating_years', data?.operatingYears);
          setValue('fb_link', data?.fbLink);
          setValue('ig_link', data?.igLink);
          setValue('web_link', data?.webSite);
          setValue('introduction', data?.introduction);
          setValue('aimag', data?.aimag);
          setValue('soum_duureg', data?.soumDuureg);
          setValue('bag_horoo', data?.bagKhoroo);
          setValue('bair_toot', data?.bairToot);
          setValue('detail', data?.detail);

          let _latitude = data.latitude;
          let _longitude = data.longitude;

          if (
            !data.latitude ||
            data.latitude === 'undefined' ||
            data.latitude === 'null'
          ) {
            _latitude = null;
          }

          if (
            !data.longitude ||
            data.longitude === 'undefined' ||
            data.longitude === 'null'
          ) {
            _longitude = null;
          }

          if (_latitude && _longitude) {
            setValue('imap_location', {
              lt: _latitude,
              lng: _longitude,
            });
          }
        }
      });

      fetchCategoryList();
      fecthAimagList();
      fetchDuuregList();
      fetchHorooList();
    }
  }, [
    open,
    fetchCategoryList,
    fecthAimagList,
    fetchDuuregList,
    fetchHorooList,
  ]);

  const getAimagValue = () => {
    if (data?.aimag && aimagList?.length > 0) {
      const find = aimagList.find((item) => item.label === data.aimag);

      return find ? find.value : null;
    }
  };

  const getDuuregValue = () => {
    if (data?.soumDuureg && duuregList?.length > 0) {
      const find = duuregList.find((item) => item.label === data.soumDuureg);

      return find ? find.value : null;
    }
  };

  const getHorooValue = () => {
    if (data?.bagKhoroo && horooList?.length > 0) {
      const find = horooList.find((item) => item.label === data.bagKhoroo);

      return find ? find.value : null;
    }
  };

  const saveOnSubmit = () => {};

  return (
    <Modal
      title='Ажлын газрын мэдээлэл засах'
      open={open}
      scrolling
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onClose={() => setOpen(false)}
    >
      <Photo
        width={80}
        height={80}
      />

      <div className='flex flex-col gap-3'>
        <b className='text-primary -mb-2'>Үндсэн мэдээлэл</b>

        <span className='grid grid-cols-2 gap-8'>
          <FormElement
            label='Салбарын нэр'
            message={errors.name?.message}
          >
            <input
              className={['w-full', errors.name ? 'alert_input' : ''].join(' ')}
              {...register('name')}
            />
          </FormElement>

          <FormElement
            label='Утасны дугаар'
            message={errors.phone_number?.message}
            hideAsterisk
          >
            <input
              className={[
                'w-full',
                errors.phone_number ? 'alert_input' : '',
              ].join(' ')}
              {...register('phone_number')}
            />
          </FormElement>
        </span>

        <span className='grid grid-cols-2 gap-8'>
          <FormElement
            label='Үйл ажиллагааны төрөл'
            message={errors.category_name?.message}
          >
            <Select
              options={categoryList}
              value={getValues('category_name')}
              alert={errors.category_name}
              hiddenClear
              // onChange={(opt) => onChange(opt && opt.value)}
            />
          </FormElement>

          <FormElement
            label='Ажилласан жил'
            message={errors.operating_years?.message}
          >
            <input
              className={[
                'w-full',
                errors.operating_years ? 'alert_input' : '',
              ].join(' ')}
              type='number'
              {...register('operating_years')}
            />
          </FormElement>
        </span>

        <span className='grid grid-cols-2 gap-8'>
          <FormElement
            label='Facebook линк'
            message={errors.fb_link?.message}
            hideAsterisk
          >
            <input
              className={['w-full', errors.fb_link ? 'alert_input' : ''].join(
                ' '
              )}
              type='number'
              {...register('fb_link')}
            />
          </FormElement>

          <FormElement
            label='Instagram линк'
            message={errors.ig_link?.message}
            hideAsterisk
          >
            <input
              className={['w-full', errors.ig_link ? 'alert_input' : ''].join(
                ' '
              )}
              type='number'
              {...register('ig_link')}
            />
          </FormElement>
        </span>

        <span className='grid grid-cols-2 gap-8'>
          <FormElement
            label='Вебсайтын линк'
            message={errors.web_link?.message}
            hideAsterisk
          >
            <input
              className={['w-full', errors.web_link ? 'alert_input' : ''].join(
                ' '
              )}
              type='number'
              {...register('web_link')}
            />
          </FormElement>
        </span>

        <FormElement
          label='Танилцуулга'
          message={errors.introduction?.message}
          hideAsterisk
        >
          <Textarea
            className='w-full'
            rows={4}
            maxLength={200}
            shownCount
          />
        </FormElement>
      </div>

      <div className='flex flex-col gap-3'>
        <b className='text-primary -mb-2'>Хаягийн мэдээлэл</b>

        <span className='grid grid-cols-2 gap-8'>
          <FormElement
            label='Хот/Аймаг'
            message={errors.aimag?.message}
          >
            <Select
              options={aimagList}
              value={getAimagValue()}
              alert={errors.aimag}
              hiddenClear
              onChange={(opt) => setValue('aimag', opt && opt.value)}
            />
          </FormElement>

          <FormElement
            label='Дүүрэг/Сум'
            message={errors.soum_duureg?.message}
          >
            <Select
              options={duuregList}
              value={getDuuregValue()}
              alert={errors.soum_duureg}
              hiddenClear
              onChange={(opt) => setValue('soum_duureg', opt && opt.value)}
            />
          </FormElement>
        </span>

        <span className='grid grid-cols-2 gap-8'>
          <FormElement
            label='Хороо/Баг'
            message={errors.bag_horoo?.message}
          >
            <Select
              options={horooList}
              value={getValues('bag_horoo')}
              alert={errors.bag_horoo}
              hiddenClear
              onChange={(opt) => setValue('bag_horoo', opt && opt.value)}
            />
          </FormElement>

          <FormElement
            label='Байр, Тоот'
            message={errors.bair_toot?.message}
          >
            <input
              className={['w-full', errors.bair_toot ? 'alert_input' : ''].join(
                ' '
              )}
              {...register('bair_toot')}
            />
          </FormElement>
        </span>

        <FormElement
          label='Хаягийн дэлгэрэнгүй'
          message={errors.detail?.message}
          hideAsterisk
        >
          <textarea
            className={['w-full', errors.detail ? 'alert_input' : ''].join(' ')}
            rows={4}
            {...register('detail')}
          />
        </FormElement>

        <button className='normal_btn w-full rounded-full mt-2'>
          Газрын зургаас сонгох
        </button>
      </div>
    </Modal>
  );
};

export default EditOrgaInfo;
