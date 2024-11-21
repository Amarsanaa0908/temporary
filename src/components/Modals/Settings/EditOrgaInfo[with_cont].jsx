'use client';

import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, Modal, Select } from '@/ui';
import { apiList, callGet } from '@/axios/api';

const schema = Yup.object({
  aimag: Yup.string().required('Хот/Аймагаа оруулна уу'),
  soum_duureg: Yup.string().required('Дүүрэг/Сумаа оруулна уу'),
  bag_horoo: Yup.string().required('Хороо/Багаа оруулна уу'),
});

const EditOrgaInfo = ({ open, setOpen }) => {
  const [isMounted, setIsMounted] = useState(false);

  const [data, setData] = useState();
  const [aimagList, setAimagList] = useState([]);
  const [duuregList, setDuuregList] = useState([]);
  const [horooList, setHorooList] = useState([]);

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

  const setDataHandler = useCallback(async (_data) => {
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
    const aimagCode = getListValue(_data?.aimag, _aimagList);

    const duuregRes = await callGet(
      `${apiList.ref}filters=["parent_code", "${aimagCode}"]`
    );
    const _duuregList = duuregRes?.items?.map((item) => ({
      value: item.code,
      label: item.name,
    }));
    const duuregCode = getListValue(_data?.soumDuureg, _duuregList);

    const horooRes = await callGet(
      `${apiList.ref}filters=["parent_code", "${duuregCode}"]`
    );
    const _horooList = horooRes?.items?.map((item) => ({
      value: item.code,
      label: item.name,
    }));
    const horooCode = getListValue(_data?.bagKhoroo, _horooList);

    setData({
      ..._data,
      aimag: aimagCode,
      soumDuureg: duuregCode,
      bagKhoroo: horooCode,
    });

    setDuuregList(_duuregList);
    setHorooList(_horooList);

    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      callGet(`${apiList.info}/`).then((res) => {
        if (res?.status) {
          const { data } = res;

          setDataHandler(data);
        }
      });
    }
  }, [open]);

  const {
    formState: { errors },
    control,
    getValues,
    setValue,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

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

        setIsMounted(true);
      }
    });
  };

  const aimagOnChange = (option, onChange) => {
    setIsMounted(false);

    setDuuregList([]);
    setHorooList([]);

    setData({
      ...data,
      aimag: option.value,
      soumDuureg: '',
      bagKhoroo: '',
    });

    onChange(option.value);
    setValue('soum_duureg', '');
    setValue('bag_horoo', '');

    setSubOptions(setDuuregList, setHorooList, option.value);
  };

  const duuregOnChange = (option, onChange) => {
    setHorooList([]);

    setData({
      ...data,
      soumDuureg: option.value,
      bagKhoroo: '',
    });

    onChange(option.value);
    setValue('bag_horoo', '');

    setSubOptions(setHorooList, null, option.value);
  };

  const horooOnChange = (option, onChange) => {
    setData({ ...data, bagKhoroo: option.value });

    onChange(option.value);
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
      {isMounted && (
        <>
          <FormElement
            label='Хот/Аймаг'
            message={errors.aimag?.message}
          >
            <Controller
              name='aimag'
              control={control}
              defaultValue={data && data.aimag}
              render={({ field: { onChange, value } }) => (
                <Select
                  options={aimagList}
                  value={value}
                  alert={errors.aimag}
                  hiddenClear
                  onChange={(opt) => aimagOnChange(opt, onChange)}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Дүүрэг/Сум'
            message={errors.soum_duureg?.message}
          >
            <Controller
              name='soum_duureg'
              control={control}
              defaultValue={data && data.soumDuureg}
              render={({ field: { onChange, value } }) => (
                <Select
                  options={duuregList}
                  value={value}
                  alert={errors.soum_duureg}
                  hiddenClear
                  onChange={(opt) => duuregOnChange(opt, onChange)}
                />
              )}
            />
          </FormElement>

          <FormElement
            label='Хороо/Баг'
            message={errors.bag_horoo?.message}
          >
            <Controller
              name='bag_horoo'
              control={control}
              defaultValue={data && data.bagKhoroo}
              render={({ field: { onChange, value } }) => (
                <Select
                  options={horooList}
                  value={value ? value : null}
                  alert={errors.bag_horoo}
                  hiddenClear
                  onChange={(opt) => horooOnChange(opt, onChange)}
                />
              )}
            />
          </FormElement>
        </>
      )}
    </Modal>
  );
};

export default EditOrgaInfo;
