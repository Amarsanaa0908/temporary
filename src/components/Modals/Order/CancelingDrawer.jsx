'use client';

import { useEffect, useState } from 'react';
import moment from 'moment';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { Drawer, FormElement, Select } from '@/ui';
import { InfoCol, InfoData, InfoLabel, InfoRow, Infos } from '@/ui/Infos';
import { apiList, callGet, callPatch } from '@/axios/api';

const schema = Yup.object({
  reason: Yup.string().required('Цуцлах шалтгаанаа оруулна уу'),
});

const CancelingDrawer = ({ orderID, open, setIsLoading, onClose }) => {
  const [data, setData] = useState([]);
  const [reasons, setReasons] = useState([]);

  const {
    formState: { errors },
    control,
    watch,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (open) {
      orderID &&
        callGet(`${apiList.order}/list?filters=[["id","${orderID}"]]`).then(
          (res) => {
            if (res?.items) {
              const _data = res.items[0];

              setData({
                ..._data,
                serviceType: _data?.bundles
                  ? 'Багц үйлчилгээ'
                  : 'Дан үйлчилгээ',
                orderTime:
                  moment(new Date(_data.since)).format('HH:mm') +
                  ' ~ ' +
                  moment(new Date(_data.till)).format('HH:mm'),
              });
            }
          }
        );

      callGet(
        `${apiList.ref}filters=["parent_code","ORDER_CANCEL_REASON"]`
      ).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;
          const _options = items.map((item) => ({
            value: item.code,
            label: item.name,
          }));

          setReasons(_options);
        }
      });
    } else {
      setData([]);
    }
  }, [open]);

  const onCloseHandler = () => {
    reset({});
    onClose();
  };

  const saveHandler = (values) => {
    setIsLoading(true);

    const DATA = {
      id: orderID,
      reasonCode: values.reason,
    };

    callPatch(`${apiList.order}/`, DATA).then((res) => {
      if (res?.status) {
        onCloseHandler();
      }

      setIsLoading(false);
    });
  };

  return (
    <Drawer
      title='Захиалга цуцлах'
      open={open}
      onClose={onCloseHandler}
    >
      <Infos>
        <InfoRow>
          <InfoCol>
            <InfoLabel label='Захиалагчийн утас' />
            <InfoData data={data?.customerPhoneNumber} />
          </InfoCol>

          <InfoCol>
            <InfoLabel label='Ажилтан' />
            <InfoData data={data?.customerName} />
          </InfoCol>
        </InfoRow>

        <InfoRow>
          <InfoCol>
            <InfoLabel label='Үйлчилгээний төрөл' />
            <InfoData data={data?.serviceType} />
          </InfoCol>

          <InfoCol>
            <InfoLabel label='Үйлчилгээ' />

            <InfoData>
              <ul className='list-decimal pl-4.5'>
                {data?.services?.length > 0 &&
                  data?.services.map((service) => (
                    <li key={service.id}>{service.name}</li>
                  ))}
              </ul>
            </InfoData>
          </InfoCol>
        </InfoRow>

        <InfoRow>
          <InfoCol>
            <InfoLabel label='Захиалгын огноо' />
            <InfoData data={data?.sinceMonth} />
          </InfoCol>

          <InfoCol>
            <InfoLabel label='Захиалгын цаг' />
            <InfoData data={data?.orderTime} />
          </InfoCol>
        </InfoRow>
      </Infos>

      <form
        className='sm:w-[520px] flex flex-col gap-4.5 mt-4.5'
        onSubmit={handleSubmit(saveHandler)}
      >
        <FormElement
          label='Цуцалж буй шалтгаан'
          message={errors.reason?.message}
        >
          <Controller
            name='reason'
            control={control}
            defaultValue={watch('reason')}
            render={({ field: { onChange, value } }) => (
              <span className='w-full'>
                <Select
                  options={reasons}
                  value={value}
                  alert={errors.reason}
                  onChange={(sel) => onChange(sel && sel.value)}
                />
              </span>
            )}
          />
        </FormElement>

        <div className='bg-red-100 border border-red-400 rounded-xl p-4.5'>
          <b className='text-red-500'>Анхааруулга</b>

          <span>
            <p>Та захиалгыг өөрчлөхдөө итгэлтэй байна уу?</p>

            <ul className='flex flex-col gap-2 text-sm mt-2'>
              <li>
                Захиалагчийн хүсэлтээр эсвэл захиалагч зөвшөөрсний үндсэн дээр
                захиалгыг өөрчилнө үү.
              </li>

              <li>
                Захиалга өөрчилснөөс үүдэн гарах аливаа эрсдэлийг манай
                байгууллага болон платформ хариуцахгүй болохыг анхаарна уу.
              </li>
            </ul>
          </span>
        </div>

        <button
          className='normal_btn w-full bg-red-500 !outline-none border-red-500 text-white hover:bg-red-500 hover:text-white'
          type='submit'
        >
          Захиалга цуцлах
        </button>
      </form>
    </Drawer>
  );
};

export default CancelingDrawer;
