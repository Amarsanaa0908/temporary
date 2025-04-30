'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { formatAmount, getIfEmpty } from '@/lib/helper';
import { CalendarIcon, TimeIcon, WalletPackageIcon } from '@/utils/icons';
import Box from '@/utils/Box';
import { FormElement, Modal } from '@/ui';
import { apiList, callPatch } from '@/axios/api';

const schema = Yup.object({
  note: Yup.string().required('Хүсэлтээ оруулна уу'),
});

const CurrentOrder = ({ id, data, setIsLoading }) => {
  const [openRequest, setOpenRequest] = useState(false);

  const {
    formState: { errors },
    setValue,
    register,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onClose = () => {
    setValue('note', '');
    setOpenRequest(false);
  };

  const saveOnSubmit = (values) => {
    const DATA = {
      id,
      note: values.note,
      accepted: true,
    };

    setIsLoading(true);

    callPatch(`${apiList.ceo}/respond`, DATA)
      .then((res) => {
        if (res?.status) {
          onClose();
        }
      })
      .finally(() => setIsLoading(false));
  };

  return (
    <div className='flex flex-col gap-4.5'>
      <Modal
        title='Хэрэглэгчийн хүсэлт'
        widthFit
        enableForm
        open={openRequest}
        okText='Зөвшөөрөх'
        cancelText='Татгалзах'
        onOK={handleSubmit(saveOnSubmit)}
        onCancel={onClose}
        onClose={onClose}
      >
        <FormElement
          label='Та надаас ямар зөвлөгөө авах хүсэлтэй байна вэ?'
          message={errors.note?.message}
        >
          <textarea
            className={['w-full', errors.note ? 'alert_input' : ''].join(' ')}
            rows={4}
            {...register('note')}
          />
        </FormElement>
      </Modal>

      <div className='flex flex-col gap-2'>
        <b>{getIfEmpty(data?.serviceName, true)}</b>

        <Box noDivider>
          <ul className='flex flex-col gap-4.5'>
            <li className='flex gap-3'>
              <span className='w-12 h-12 grid place-items-center border rounded-full'>
                <CalendarIcon color='var(--primary-color)' />
              </span>

              <span className='flex flex-col'>
                Үйлчилгээний огноо
                <b>
                  {data?.startAt &&
                    moment(data.startAt).format(dateFormats.WITHOUT_TIME)}
                </b>
              </span>
            </li>

            <li className='flex gap-3 border-y py-3'>
              <span className='w-12 h-12 grid place-items-center border rounded-full'>
                <TimeIcon color='var(--primary-color)' />
              </span>

              <span className='flex flex-col'>
                Цаг
                <b>
                  {data?.startAt &&
                    data?.endAt &&
                    moment(data.startAt).format('HH:mm') +
                      ' ~ ' +
                      moment(data.endAt).format('HH:mm')}
                </b>
              </span>
            </li>

            <li className='flex gap-3'>
              <span className='w-12 h-12 grid place-items-center border rounded-full'>
                <WalletPackageIcon color='var(--primary-color)' />
              </span>

              <span className='flex flex-col'>
                Төлбөр <b>{formatAmount(data?.payment).formatted}</b>
              </span>
            </li>
          </ul>
        </Box>
      </div>

      <div className='flex flex-col gap-2'>
        <b>Төлбөрийн мэдээлэл</b>

        <Box noDivider>
          <ul className='flex flex-col gap-4.5'>
            <li className='flex justify-between'>
              <span className='text-gray-500'>Нийт төлбөр</span>

              <b>{formatAmount(data?.payment).formatted}</b>
            </li>

            <li className='flex justify-between border-y py-3'>
              <span className='text-gray-500'>Төлсөн</span>

              <b>{formatAmount(data?.prePayment).formatted}</b>
            </li>

            <li className='flex justify-between text-primary'>
              Үлдэгдэл төлбөр
              <b>{formatAmount(data?.amount).formatted}</b>
            </li>
          </ul>
        </Box>
      </div>

      <button
        className='group w-full'
        onClick={() => setOpenRequest(true)}
      >
        Хүсэлтэд хариулах
      </button>
    </div>
  );
};

export default CurrentOrder;
