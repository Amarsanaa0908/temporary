'use client';

import { useCallback, useEffect, useState } from 'react';
import moment from 'moment';
import { Modal } from '@/ui';
import { dateFormats } from '@/lib/constants';
import { formatAmount } from '@/lib/helper';
import { CorporateIcon, PeopleTeamIcon, ThunderIcon } from '@/utils/icons';
import { apiList, callGet, callPost } from '@/axios/api';
import Payment from './Payment';

const Activation = ({ open, payType, activatedID, id, setOpen }) => {
  const [data, setData] = useState();
  const [payData, setPayData] = useState({});
  const [enablePromo, setEnablePromo] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoAfter, setPromoAfter] = useState();
  const [openPayment, setOpenPayment] = useState(false);

  const fetchData = useCallback(
    (_apiURL) => {
      let API_URL = `${apiList.payment}/info?id=${id}`;

      if (promoAfter) {
        API_URL += `&promo=${promoCode}`;
      }

      if (_apiURL) {
        API_URL = _apiURL;
      }

      callGet(API_URL).then((res) => {
        if (res?.status) {
          setData(res.data);
        }
      });
    },
    [id, promoAfter]
  );

  useEffect(() => {
    if (open) {
      if (payType === 'buy') {
        fetchData();
      } else {
        let API_URL = `${apiList.payment}/${payType}/info?confId=${id}&id=${activatedID}`;

        if (promoAfter) {
          API_URL += `&promo=${promoCode}`;
        }

        fetchData(API_URL);
      }
    } else {
      setData();

      setEnablePromo(false);
      setPromoAfter();
      setPromoCode('');
    }
  }, [open, payType, activatedID, id, promoAfter, fetchData]);

  let ICON = '';

  if (data) {
    if (String(data?.name).includes('Pro')) {
      ICON = <ThunderIcon />;
    }

    if (String(data?.name).includes('Team')) {
      ICON = <PeopleTeamIcon />;
    }

    if (String(data?.name).includes('Business')) {
      ICON = <CorporateIcon />;
    }
  }

  const promoOnChange = (e) => {
    const { value } = e.target;
    const uppercase = String(value).toUpperCase();

    setPromoCode(uppercase);
  };

  const disablePromo = () => {
    setEnablePromo(false);
    setPromoAfter();
    setPromoCode('');
  };

  const checkPromoHandler = () => {
    callPost(`${apiList.payment}/promo/check`, {
      packageId: id,
      code: promoCode,
    }).then((res) => {
      if (res?.status) {
        setPromoAfter(res.data);
      }
    });
  };

  const onClose = () => {
    setEnablePromo(false);
    setPromoCode('');

    setOpen(false);
  };

  const continueHandler = () => {
    const DATA = {
      id: payType === 'upgrade' ? data?.id : id,
      code: promoCode,
    };

    let PAY_TYPE = '';

    if (payType === 'extend' || payType === 'upgrade') {
      PAY_TYPE = payType;
    }

    callPost(`${apiList.payment}/${PAY_TYPE}`, DATA).then((res) => {
      if (res?.status) {
        // setPayData(res.data);
        // setOpenPayment(true);

        // setOpen(false);

        if (promoAfter?.percent == 100) {
          window.location.replace('/package-info');
        } else {
          setPayData(res.data);
          setOpenPayment(true);
        }
      }
    });
  };

  const renderPaidAmount = () => {
    let amount = formatAmount(data?.subtotal).formatted;

    // if (data?.total > 0) {
    //   amount = formatAmount(data.total).formatted;
    // }

    if (promoAfter?.discounted) {
      amount = formatAmount(promoAfter?.discounted).formatted;
    }

    return (
      <li className='flex justify-between border-t pt-2'>
        <p>Төлөх дүн</p>
        <b>{amount}</b>
      </li>
    );
  };

  return (
    <>
      <Payment
        data={payData}
        open={openPayment}
        setOpen={setOpenPayment}
      />

      <Modal
        title='Багц идэвхжүүлэх'
        width={400}
        open={open}
        onClose={onClose}
      >
        <div className='flex flex-col gap-4'>
          <div className='flex justify-between'>
            <div className='flex items-center gap-3'>
              <div className='min-w-10 h-10 flex justify-center items-center border rounded-full'>
                {ICON}
              </div>

              <span className='flex flex-col'>
                <p className='text-xs text-gray-500 whitespace-nowrap'>
                  Багцын нэр
                </p>
                <b className='text-sm'>{data?.name}</b>
              </span>
            </div>

            <div className='flex flex-col items-end text-end'>
              <p className='text-xs text-gray-500'>Үргэлжлэх хугацаа</p>
              <b className='text-sm text-primary'>
                {moment(data?.startDate).format(dateFormats.WITHOUT_TIME)}
                {' ~ '}
                {moment(data?.endDate).format(dateFormats.WITHOUT_TIME)}
              </b>
            </div>
          </div>

          <ul className='flex flex-col gap-2'>
            <li className='flex justify-between'>
              <p>
                Багцын төлбөр
                <span className='text-sm text-gray-500 ml-1'>
                  /{data?.interval}/
                </span>
              </p>

              <b>{formatAmount(data?.amount).formatted}</b>
            </li>

            <li className='flex justify-between'>
              Урамшуулалт хугацаа
              <b>{data?.sale > 0 ? formatAmount(data?.sale).formatted : '-'}</b>
            </li>

            {data?.difference > 0 && (
              <li className='flex justify-between'>
                Өмнөх багцын үлдэгдэл
                <b>{formatAmount(data.difference).formatted}</b>
              </li>
            )}

            {promoAfter?.percent > 0 && (
              <li className='flex justify-between items-center'>
                Промо хөнгөлөлт
                {/* <b className='text-red-500 text-sm'>
                  -{formatAmount(promoAfter.percent).formatted}
                </b> */}
                <b className='text-red-500 text-sm'>-{promoAfter.percent}%</b>
              </li>
            )}

            {renderPaidAmount()}
          </ul>

          {enablePromo ? (
            <div className='flex gap-2'>
              <input
                className='w-full'
                placeholder='Промо кодоо оруулна уу'
                value={promoCode}
                onChange={promoOnChange}
              />

              <button
                className='normal_btn'
                onClick={disablePromo}
              >
                X
              </button>
              <button
                type='primary'
                onClick={checkPromoHandler}
              >
                Шалгах
              </button>
            </div>
          ) : (
            <button
              className='normal_btn w-full text-dark font-light rounded'
              onClick={() => setEnablePromo(true)}
            >
              Промо код оруулах
            </button>
          )}

          <div className='flex gap-4'>
            <button
              className='normal_btn w-full'
              onClick={onClose}
            >
              Цуцлах
            </button>

            <button
              className='w-full'
              disabled={enablePromo && !promoAfter}
              onClick={continueHandler}
            >
              {enablePromo && !promoAfter
                ? 'Промо кодоо шалгана уу'
                : 'Үргэлжлүүлэх'}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Activation;
