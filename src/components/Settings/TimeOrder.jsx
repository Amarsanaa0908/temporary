'use client';

import { useEffect, useState } from 'react';
import { numberWithCommas } from '@/lib/helper';
import { CardMinusIcon, CardPlusIcon, PencilIcon } from '@/utils/icons';
import { apiList, callGet } from '@/axios/api';
import EditTimeOrder from '../Modals/Settings/EditTimeOrder';
import { getRole } from '@/lib/auth';

const TimeOrder = ({ id, setStepDone, setCurrentStep }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState();
  const [openEdit, setOpenEdit] = useState(false);

  useEffect(() => {
    if (getRole() === 'SUPER_ADMIN' && id) {
      callGet(`${apiList.order}/conf/?id=${id}`).then((res) => {
        if (res?.status) {
          setData(res.data);
        }

        setIsLoading(false);
      });
    }
  }, [id]);

  useEffect(() => {
    if (getRole() !== 'SUPER_ADMIN') {
      callGet(`${apiList.order}/conf/`).then((res) => {
        if (res?.status) {
          setData(res.data);
        }

        setIsLoading(false);
      });
    }
  }, [isLoading]);

  const calculateQpAmount = () => {
    if (data?.prePayment) {
      const { prePayment } = data;

      const qp = prePayment / 100;
      const acc = prePayment - qp;

      return {
        qp: numberWithCommas(qp),
        acc: numberWithCommas(acc),
      };
    }
  };

  return (
    <div className='flex flex-col gap-4.5'>
      <EditTimeOrder
        setIsLoading={setIsLoading}
        data={data}
        qpAmount={calculateQpAmount()}
        open={openEdit}
        setOpen={setOpenEdit}
        setStepDone={setStepDone}
        setCurrentStep={setCurrentStep}
      />

      <div className='flex justify-between items-center gap-4.5'>
        <p className='text-primary'>
          Урьдчилгаа төлбөр {data?.isPrePayment ? 'авна' : 'авахгүй'}
        </p>

        {getRole() === 'SUPER_ADMIN' || (
          <button
            className='normal_btn gap-2'
            onClick={() => setOpenEdit(true)}
          >
            <PencilIcon color='var(--primary-color)' /> Өөрчлөх
          </button>
        )}
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
        <div className='flex flex-col gap-4.5'>
          <ul className='grid grid-cols-2 gap-4.5 bg-grey rounded-xl p-4.5'>
            <li>
              <CardMinusIcon />

              <p className='text-gray-500 my-1'>Qpay шимтгэл 1.0%</p>
              <b>
                {calculateQpAmount() ? `${calculateQpAmount().qp}₮` : '---'}
              </b>
            </li>

            <li>
              <CardPlusIcon />

              <p className='text-gray-500 my-1'>Дансанд орох дүн</p>
              <b>
                {calculateQpAmount() ? `${calculateQpAmount().acc}₮` : '---'}
              </b>
            </li>
          </ul>

          <div>
            <p className='font-medium mb-1'>Захиалга нээх хугацаа</p>

            <p className='bg-grey font-semibold rounded-full px-4 py-2'>
              {`${data?.orderOpenDay} хоногийн өмнө`}
            </p>
          </div>

          <div>
            <p className='font-medium mb-1'>Захиалга хаах хугацаа</p>

            <ul className='grid grid-cols-2 xl:grid-cols-3 gap-4'>
              <li className='col-span-2 xl:col-span-1 bg-grey font-semibold rounded-full px-4 py-2'>
                {`${data?.orderCloseDay} хоног`}
              </li>
              <li className='bg-grey font-semibold rounded-full px-4 py-2'>
                {`${data?.orderCloseHour} цаг`}
              </li>
              <li className='bg-grey font-semibold rounded-full px-4 py-2'>
                {`${data?.orderCloseMin} минут`}
              </li>
            </ul>
          </div>
        </div>

        <div className='flex flex-col justify-between gap-4.5'>
          <div className='flex flex-col gap-4.5'>
            <p>
              Цаг баталгаажуулах төлбөр: <b>{`${data?.prePayment}%`}</b>
            </p>

            <div>
              <p className='font-medium mb-1'>
                Цаг баталгаажуулах урьдчилгаа төлбөрийг үйлчилгээний төлбөрөөс
                хасаж тооцно уу! Жишээ нь
              </p>

              <ul className='flex flex-col gap-1'>
                <li className='flex justify-between'>
                  <p>Үйлчилгээний төлбөр:</p>
                  <p>300’000₮</p>
                </li>

                <li className='flex justify-between'>
                  <p>Урьдчилгаа төлбөр:</p>
                  <p className='text-red-500'>-30’000₮</p>
                </li>

                <li className='flex justify-between text-primary'>
                  <p>Хэрэглэгчээс авах төлбөр:</p>
                  <p>270’000₮</p>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <p className='font-medium mb-1'>
              Захиалга өөрчлөх боломжит хугацаа
            </p>

            <ul className='grid grid-cols-2 xl:grid-cols-3 gap-4'>
              <li className='col-span-2 xl:col-span-1 bg-grey font-semibold rounded-full px-4 py-2'>
                {`${data?.orderEditDay} хоног`}
              </li>
              <li className='bg-grey font-semibold rounded-full px-4 py-2'>
                {`${data?.orderEditHour} цаг`}
              </li>
              <li className='bg-grey font-semibold rounded-full px-4 py-2'>
                {`${data?.orderEditMin} минут`}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeOrder;
