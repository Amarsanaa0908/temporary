'use client';

import { useCallback, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { FormElement, Modal, Photo, Select, Textarea } from '@/ui';
import { apiList, callGet } from '@/axios/api';

const schema = Yup.object({
  aimag: Yup.string().required('Хот/Аймагаа оруулна уу'),
  soum_duureg: Yup.string().required('Дүүрэг/Сумаа оруулна уу'),
  bag_horoo: Yup.string().required('Хороо/Багаа оруулна уу'),
});

const EditOrgaInfo = ({ open, setOpen }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [data, setData] = useState(null);
  const [aimagList, setAimagList] = useState([]);
  const [choseAimag, setChoseAimag] = useState('');
  const [duuregList, setDuuregList] = useState([]);
  const [choseDuureg, setChoseDuureg] = useState('');
  const [horooList, setHorooList] = useState([]);

  const {
    formState: { errors },
    control,
    getValues,
    setValue,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const fecthAimagList = useCallback(() => {
    callGet(`${apiList.ref}filters=["parent_code","AIMAG"]`).then((res) => {
      if (res?.items?.length > 0) {
        const { items } = res;

        const _options = items.map((item) => ({
          value: item.code,
          label: item.name,
        }));

        setAimagList(_options);
        setIsMounted(true);
      }
    });
  }, []);

  const fetchDuuregList = useCallback(() => {
    if (choseAimag) {
      callGet(`${apiList.ref}filters=["parent_code", "${choseAimag}"]`).then(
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
  }, [choseAimag]);

  const fetchHorooList = useCallback(() => {
    if (choseDuureg) {
      callGet(`${apiList.ref}filters=["parent_code", "${choseDuureg}"]`).then(
        (res) => {
          if (res?.items?.length > 0) {
            const { items } = res;

            const _options = items.map((item) => ({
              value: item.code,
              label: item.name,
            }));

            setHorooList(_options);
          }
        }
      );
    }
  }, [choseDuureg]);

  useEffect(() => {
    if (open) {
      callGet(`${apiList.info}/`).then((res) => {
        if (res?.status) {
          const { data } = res;

          setData(data);
        }
      });

      fecthAimagList();
      fetchDuuregList();
      fetchHorooList();
    }
  }, [open, fecthAimagList, fetchDuuregList, fetchHorooList]);

  const getAimagValue = () => {
    console.log('get aimag--->', choseAimag);

    if (data?.aimag && aimagList?.length > 0) {
      const find = aimagList.find((item) => item.label === data.aimag);

      console.log('aimag val--->', find.value);
      return find ? find.value : null;
    }
  };

  const getDuuregValue = () => {
    console.log('get duureg--->', choseDuureg);

    if (choseDuureg && duuregList?.length > 0) {
      const find = duuregList.find((item) => item.label === choseDuureg);

      console.log('duureg val--->', find.value);
      return find ? find.value : null;
    }
  };

  const getHorooValue = () => {
    if (data?.bagKhoroo && horooList?.length > 0) {
      const find = horooList.find((item) => item.label === data.bagKhoroo);

      return find ? find.value : null;
    }
  };

  const aimagOnChange = (opt, onChange) => {
    setChoseAimag(opt && opt.value);
    onChange(opt && opt.value);

    setValue('soum_duureg', '');
  };

  const duuregOnChange = (opt, onChange) => {
    setChoseDuureg(opt && opt.value);
    onChange(opt && opt.value);

    setValue('bag_horoo', '');
  };

  const saveOnSubmit = () => {};

  return (
    isMounted && (
      <Modal
        title='Ажлын газрын мэдээлэл засах'
        open={open}
        scrolling
        enableForm
        onOK={handleSubmit(saveOnSubmit)}
        onClose={() => setOpen(false)}
      >
        <div className='flex flex-col gap-3'>
          <b className='text-primary -mb-2'>Хаягийн мэдээлэл</b>

          <span className='grid grid-cols-2 gap-8'>
            <FormElement
              label='Хот/Аймаг'
              message={errors.aimag?.message}
            >
              <Controller
                name='aimag'
                control={control}
                defaultValue={getAimagValue()}
                render={({ field: { onChange, value } }) => (
                  <>
                    <Select
                      options={aimagList}
                      value={value}
                      alert={errors.aimag}
                      hiddenClear
                      onChange={(opt) => aimagOnChange(opt, onChange)}
                    />
                  </>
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
                defaultValue={getDuuregValue()}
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
          </span>

          <span className='grid grid-cols-2 gap-8'>
            <FormElement
              label='Хороо/Баг'
              message={errors.bag_horoo?.message}
            >
              <Controller
                name='bag_horoo'
                control={control}
                defaultValue={getHorooValue()}
                render={({ field: { onChange, value } }) => (
                  <Select
                    options={horooList}
                    value={value}
                    alert={errors.bag_horoo}
                    hiddenClear
                    onChange={(opt) => onChange(opt && opt.value)}
                  />
                )}
              />
            </FormElement>
          </span>
        </div>
      </Modal>
    )
  );
};

export default EditOrgaInfo;
