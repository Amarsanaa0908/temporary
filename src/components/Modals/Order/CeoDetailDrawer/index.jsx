'use client';

import { useEffect, useState } from 'react';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { getIfEmpty } from '@/lib/helper';
import Box from '@/utils/Box';
import { Drawer, Photo } from '@/ui';
import { useOrderContext } from '@/context/OrderContext';
import CurrentOrder from './CurrentOrder';
import PrevOrder from './PrevOrder';
import { apiList, callGet } from '@/axios/api';

const CeoDetailDrawer = () => {
  const {
    states: { isLoading, orderID, openDetail },
    setters: { setIsLoading },
    handlers: { handleVisibleDetailDrawer },
  } = useOrderContext();

  const [infos, setInfos] = useState({});
  const [prevOrder, setPrevOrder] = useState(false);
  const [nullCustomer, setNullCustomer] = useState(false);

  useEffect(() => {
    if (openDetail) {
      setInfos({});
      setPrevOrder(false);
      setNullCustomer(false);

      callGet(`${apiList.ceo}/order?id=${orderID}`).then((res) => {
        if (res?.status) {
          const { data } = res;
          let amount = data.payment;

          if (parseInt(data?.prePayment) > 0) {
            amount = amount - data.prePayment;
          }

          const checkHasDate = (date) =>
            moment(date).format('YYYY-MM-DD') !== '0001-01-01';

          if (
            !data?.image &&
            !data?.name &&
            !data?.phone &&
            !checkHasDate(data?.lastAt) &&
            !checkHasDate(data?.createdAt)
          ) {
            setNullCustomer(true);
          }

          setInfos({
            ...data,
            lastAt: checkHasDate(data?.lastAt) && data.lastAt,
            createdAt: checkHasDate(data?.createdAt) && data.createdAt,
            startAt: checkHasDate(data?.startAt) && data.startAt,
            endAt: checkHasDate(data?.endAt) && data.endAt,
            lastOrderStart:
              checkHasDate(data?.lastOrderStart) && data.lastOrderStart,
            lastOrderEnd: checkHasDate(data?.lastOrderEnd) && data.lastOrderEnd,
            amount,
          });
        }
      });
    }
  }, [isLoading, openDetail, orderID]);

  return (
    <Drawer
      title='Захиалгын дэлгэрэнгүй'
      open={openDetail}
      onClose={() => handleVisibleDetailDrawer()}
    >
      <div className='sm:w-[540px] flex flex-col gap-4.5'>
        {nullCustomer ? (
          <Box noDivider>
            <center>Хэрэглэгчийн мэдээлэл байхгүй байна</center>
          </Box>
        ) : (
          <Box noDivider>
            <div className='flex items-center gap-4'>
              <Photo
                className='w-12 h-12'
                image={infos.image}
                avatar
              />

              <span className='flex flex-col font-medium'>
                <p>{getIfEmpty(infos.name)}</p>
                <p>{getIfEmpty(infos.phone, true)}</p>
              </span>
            </div>

            <ul className='grid grid-cols-3 gap-4.5 text-gray-500 mt-4.5'>
              <li className='flex flex-col justify-between text-center'>
                Бүртгүүлж байсан удаа <b className='text-dark'>{infos.total}</b>
              </li>

              <li className='flex flex-col justify-between text-center'>
                Сүүлд бүртгүүлсэн
                <b className='text-dark'>
                  {infos.lastAt &&
                    moment(infos.lastAt).format(dateFormats.WITHOUT_TIME)}
                </b>
              </li>

              <li className='flex flex-col justify-between text-center'>
                Анх бүртгүүлсэн
                <b className='text-dark'>
                  {infos.createdAt &&
                    moment(infos.createdAt).format(dateFormats.WITHOUT_TIME)}
                </b>
              </li>
            </ul>
          </Box>
        )}

        <div>
          <div className='grid grid-cols-2 mb-2'>
            <button
              className='text_btn w-full flex-col items-center gap-2'
              onClick={() => setPrevOrder(false)}
            >
              <p>Одоо</p>

              <div
                className={[
                  'w-full h-1 rounded-xl',
                  prevOrder ? 'bg-gray-300' : 'bg-primary',
                ].join(' ')}
              />
            </button>

            <button
              className='text_btn w-full flex-col items-center gap-2'
              onClick={() => setPrevOrder(true)}
            >
              <p>Өмнөх</p>

              <div
                className={[
                  'w-full h-1 rounded-xl',
                  prevOrder ? 'bg-primary' : 'bg-gray-300',
                ].join(' ')}
              />
            </button>
          </div>

          {prevOrder ? (
            <PrevOrder data={infos} />
          ) : (
            <CurrentOrder
              id={orderID}
              data={infos}
              setIsLoading={setIsLoading}
            />
          )}
        </div>
      </div>
    </Drawer>
  );
};

export default CeoDetailDrawer;
