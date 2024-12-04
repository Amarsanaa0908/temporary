'use client';

import { useEffect, useState } from 'react';
import { AiOutlineStop } from 'react-icons/ai';
import { v4 as uuid } from 'uuid';
import moment from 'moment';
import { getIfEmpty, numberWithCommas } from '@/lib/helper';
import { Drawer, InputAddon, Photo } from '@/ui';
import { MailDotIcon } from '@/utils/icons';
import Box from '@/utils/Box';
import { apiList, callGet, callPost } from '@/axios/api';
import PayBill from './PayBill';
import ActionDrawer from './ActionDrawer';
import { dateFormats } from '@/lib/constants';

const payTypes = [
  {
    logo: '/images/qpay_logo.png',
    type: 'QPAY',
    label: 'Qpay',
  },
  {
    logo: '',
    type: 'COMING',
    label: 'Тун удахгүй...',
  },
];

const DetailDrawer = ({
  open,
  id,
  employees,
  setOpen,
  setIsLoading,
  showMemoModal,
}) => {
  const [canEdit, setCanEdit] = useState(false);
  const [data, setData] = useState();
  const [status, setStatus] = useState();
  const [editingMemo, setEditingMemo] = useState(false);
  const [prices, setPrices] = useState([]);
  const [editingPrice, setEditingPrice] = useState(false);
  const [payType, setPayType] = useState('');
  const [qrImage, setQrImage] = useState('');
  const [payLoading, setPayLoading] = useState(false);
  const [openPayBill, setOpenPayBill] = useState(false);

  const [openAction, setOpenAction] = useState(false);
  const [actionType, setActionType] = useState('');

  useEffect(() => {
    if (open && id) {
      callGet(`${apiList.order}/list?filters=[["id","${id}"]]`).then((res) => {
        if (res?.items?.length > 0) {
          const data = res.items[0];

          const addMinute = moment(data?.since).add(data?.orderEdit, 'minutes');
          const isBefore = moment().isBefore(addMinute);

          setCanEdit(isBefore);

          const DAY = data?.sinceMonth
            ? moment(data.sinceMonth).format(dateFormats.WITHOUT_TIME)
            : '---';

          const HOUR =
            data?.since && data?.till
              ? moment(data.since).format('HH:mm') +
                ' ~ ' +
                moment(data.till).format('HH:mm')
              : '---';

          const TIME =
            data?.since && data?.till
              ? moment(data.till).diff(moment(data.since), 'minutes')
              : '---';

          const DATA = { ...data, DAY, HOUR, TIME };

          setData(DATA);

          if (data.customerId) {
            callGet(`${apiList.customer}/stat?id=${data.customerId}`).then(
              (res) => {
                if (res?.items?.length > 0) {
                  setStatus(res.items[0]);
                }
              }
            );
          }
        }
      });
    }
  }, [open, id, editingPrice]);

  const convertToMinutes = (min) => {
    if (typeof min !== 'number' || isNaN(min) || min < 0) {
      return 'Буруу утга';
    }

    const hours = Math.floor(min / 60);
    const minutes = min % 60;

    if (hours === 0) {
      return `${minutes}мин`;
    } else if (minutes === 0) {
      return `${hours}ц`;
    } else {
      return `${hours}ц ${minutes}мин`;
    }
  };

  const calculateTotalPrice = () => {
    let total_pay = 0;

    if (data?.services?.length > 0) {
      const all_pay = data.services.map((item) => item.price);
      total_pay = all_pay.reduce((item, a) => item + a, 0);
    }

    return {
      string: numberWithCommas(total_pay) + '₮',
      int: total_pay,
    };
  };

  const calculatePayAmount = () => {
    const total = calculateTotalPrice().int;
    let pay = 0;

    if (total && data?.prePayment > 0) {
      pay = total - data.prePayment;
    } else {
      pay = total;
    }

    return numberWithCommas(pay) + '₮';
  };

  const priceOnChange = (id, e) => {
    let price = e.target.value;

    if (price) {
      if (prices.length === 0) {
        setPrices([{ id, price }]);
      }

      if (prices.length > 0) {
        const included = prices.some((item) => item.id === id);

        if (included) {
          const findPrice = prices.find((item) => item.id === id);
          const editingPrice = { ...findPrice, price };

          setPrices((prev) => [...prev, editingPrice]);
        } else {
          setPrices((prev) => [...prev, { id, price }]);
        }
      }
    }
  };

  const saveMemoOnClick = () => {
    setIsLoading(true);

    const DATA = {
      orderId: id,
      note: data.note,
    };

    callPost(`${apiList.order}/note`, DATA).then((res) => {
      if (res?.status) {
        setQrImage('');
        setEditingMemo(false);
      }

      setIsLoading(false);
    });
  };

  const savePriceOnClick = () => {
    if (data?.services?.length > 0) {
      setIsLoading(true);

      const DATA = {
        id,
        services: prices,
        type: payType,
      };

      callPost(`${apiList.order}/payment`, DATA).then((res) => {
        if (res?.status) {
          setEditingPrice(false);
          payWithQPay({ noModal: false, apiHideMsg: true });
        }

        setIsLoading(false);
      });
    }
  };

  const onClosePayBill = () => {
    setPayType('');
    setOpenPayBill(false);
  };

  const payWithQPay = ({ noModal = true, apiHideMsg = false }) => {
    setPayLoading(true);
    const DATA = { id, type: payType };

    callPost(`${apiList.order}/invoice`, DATA, apiHideMsg).then((res) => {
      if (res?.status) {
        setEditingPrice(false);

        const data = JSON.parse(res.data.result);
        const { qr_image } = data;

        setOpenPayBill(noModal);
        setQrImage(qr_image);

        setPayLoading(false);
      }
    });
  };

  return (
    <>
      <Drawer
        title='Захиалгын дэлгэрэнгүй'
        open={open}
        backIcon={
          <span className='mt-[2px] mx-1'>
            <AiOutlineStop />
          </span>
        }
        backText='Цуцлах'
        saveText='Өөрчлөх'
        spaced
        showSaveButton={canEdit}
        onBack={() => {
          setActionType('canceling');
          setOpenAction(true);
        }}
        onSave={() => {
          setActionType('');
          setOpenAction(true);
        }}
        onClose={() => setOpen(false)}
      >
        <PayBill
          open={openPayBill}
          qrCode={qrImage}
          totalAmount={calculateTotalPrice}
          onClose={onClosePayBill}
        />

        <div className='sm:w-[68vw] grid lg:grid-cols-2 gap-6'>
          <div className='flex flex-col gap-6'>
            <Box noDivider>
              <div className='flex flex-col gap-4.5'>
                <b>Захиалагчийн мэдээлэл</b>

                <div className='flex justify-between items-center -mt-2'>
                  <div className='flex items-center gap-2'>
                    <Photo
                      width={48}
                      image={data?.customerImg}
                      defaultImage='/images/default_avatar.svg'
                      rounded
                    />

                    <span className='flex flex-col gap-0'>
                      <p>{getIfEmpty(data?.customerName, true)}</p>
                      <b className='leading-none'>
                        {getIfEmpty(data?.customerPhoneNumber, true)}
                      </b>
                    </span>
                  </div>

                  {data?.customerId && (
                    <button
                      className='normal_btn h-fit border-transparent rounded-full p-1'
                      onClick={() => showMemoModal('customer')}
                    >
                      <MailDotIcon />
                    </button>
                  )}
                </div>

                {status && (
                  <ul className='grid grid-cols-3 grid-rows-2 gap-2 sm:gap-x-4 sm:gap-y-3 text-sm'>
                    <li className='flex justify-between bg-light_grey rounded-xl p-2'>
                      Идэвхтэй
                      <b>{status.active}</b>
                    </li>

                    <li className='flex justify-between bg-light_grey rounded-xl p-2'>
                      Ирсэн
                      <b>{status.done}</b>
                    </li>

                    <li className='row-span-2 h-full flex justify-between items-center bg-light_grey rounded-xl p-2'>
                      Нийт
                      <b className='bg-primary text-white rounded-full px-2'>
                        {status.total}
                      </b>
                    </li>

                    <li className='flex justify-between bg-light_grey rounded-xl p-2'>
                      Цуцалсан
                      <b>{status.cancelled}</b>
                    </li>

                    <li className='flex justify-between bg-light_grey rounded-xl p-2'>
                      Ирээгүй
                      <b className='text-red-500'>{status.notDone}</b>
                    </li>
                  </ul>
                )}
              </div>
            </Box>

            <Box noDivider>
              <div className='flex flex-col gap-4.5'>
                <b>Захиалгын мэдээлэл</b>

                {data?.services?.length > 0 && (
                  <ul className='flex flex-col gap-1 text-sm -mt-2'>
                    {data.services.map((service, idx) => (
                      <li
                        key={uuid()}
                        className='w-full flex justify-between border-b pb-1'
                      >
                        {service.name}

                        <b className='text-primary'>
                          {numberWithCommas(service.price)}₮
                        </b>
                      </li>
                    ))}
                  </ul>
                )}

                <ul className='grid grid-cols-3 bg-light_grey text-sm rounded-2xl'>
                  <li className='flex flex-col justify-center items-center p-3'>
                    Өдөр
                    <b>{data?.DAY}</b>
                  </li>

                  <li className='flex flex-col justify-center items-center border-x border-x-gray-300 p-3'>
                    Цаг
                    <b>{data?.HOUR}</b>
                  </li>

                  <li className='flex flex-col justify-center items-center p-3'>
                    Хугацаа
                    <b>{convertToMinutes(data?.TIME)}</b>
                  </li>
                </ul>

                <div>
                  <div className='flex justify-between items-center mb-3'>
                    <b className='text-sm'>Захиалгын тухай тэмдэглэл</b>

                    <div className='flex gap-2'>
                      <button
                        className='second_btn h-auto text-sm px-2 py-[2px]'
                        onClick={() => setEditingMemo((prev) => !prev)}
                      >
                        {editingMemo ? 'Болих' : 'Тэмдэглэл засах'}
                      </button>

                      {editingMemo && (
                        <button
                          className='h-auto text-sm px-2 py-[2px]'
                          onClick={saveMemoOnClick}
                        >
                          Хадгалах
                        </button>
                      )}
                    </div>
                  </div>

                  <textarea
                    className='w-full'
                    placeholder='Бичих...'
                    rows={6}
                    value={data?.note || ''}
                    disabled={!editingMemo}
                    onChange={(e) =>
                      setData((prev) => ({ ...prev, note: e.target.value }))
                    }
                  />
                </div>
              </div>
            </Box>
          </div>

          <div>
            <div className='flex flex-col gap-6'>
              {data?.services?.length > 0 && (
                <Box noDivider>
                  <div className='flex flex-col gap-4.5'>
                    <div className='flex justify-between items-center'>
                      <b>Төлбөрийн мэдээлэл</b>

                      <div className='flex gap-2'>
                        <button
                          className='second_btn h-auto text-sm px-2 py-[2px]'
                          onClick={() => setEditingPrice((prev) => !prev)}
                        >
                          {editingPrice ? 'Болих' : 'Төлбөр засах'}
                        </button>

                        {editingPrice && (
                          <button
                            className='h-auto text-sm px-2 py-[2px]'
                            onClick={savePriceOnClick}
                          >
                            Хадгалах
                          </button>
                        )}
                      </div>
                    </div>

                    <ul className='flex flex-col gap-2 text-sm -mt-2'>
                      {data.services.map((service) => (
                        <li
                          key={uuid()}
                          className='w-full flex justify-between items-center border-b pb-2'
                        >
                          <span>
                            {service.name}

                            {service?.durationMin && (
                              <p className='text-gray-500 text-sm leading-none'>
                                {service.durationMin} минут
                              </p>
                            )}
                          </span>

                          {editingPrice ? (
                            <span className='w-32'>
                              <InputAddon
                                after='₮'
                                type='number'
                                defaultValue={service.price}
                                noArrow
                                onBlur={(e) => priceOnChange(service.id, e)}
                              />
                            </span>
                          ) : (
                            <b>{numberWithCommas(service.price)}₮</b>
                          )}
                        </li>
                      ))}

                      <li className='w-full flex justify-between border-b pb-2'>
                        <b>Нийт</b>
                        <b>{calculateTotalPrice().string}</b>
                      </li>

                      {data?.prePayment ? (
                        <li className='w-full flex justify-between border-b pb-2'>
                          <b>Урьдчилгаа</b>

                          <b className='text-red-500'>
                            -{numberWithCommas(data.prePayment)}₮
                          </b>
                        </li>
                      ) : null}

                      {data?.paymentStatus === 'PAID' || (
                        <li className='w-full flex justify-between text-primary'>
                          <b>Төлөх дүн</b>
                          <b>{calculatePayAmount()}</b>
                        </li>
                      )}
                    </ul>
                  </div>
                </Box>
              )}

              <Box noDivider>
                <div className='flex flex-col gap-4.5'>
                  <b>Төлбөрийн нөхцөл сонгох</b>

                  <div className='flex flex-col gap-3 -mt-2'>
                    {payTypes.map((item) => (
                      <button
                        key={uuid()}
                        className={[
                          'normal_btn w-full h-auto justify-start gap-2 text-dark rounded-xl py-2',
                          payType === item.type ? 'border-primary' : '',
                        ].join(' ')}
                        disabled={item.type === 'COMING'}
                        onClick={() => setPayType(item.type)}
                      >
                        {item.logo && (
                          <Photo
                            width={30}
                            height={30}
                            image={item.logo}
                            noIMG_URL
                          />
                        )}

                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </Box>
            </div>

            {data?.orderEdit === 'PAID' || editingPrice || (
              <center className='mt-4'>
                {payLoading ? (
                  <span className='load_spinner w-4' />
                ) : (
                  <button
                    className='w-full'
                    disabled={editingPrice || !payType}
                    onClick={payWithQPay}
                  >
                    {editingPrice || !payType
                      ? 'Төлбөрийн нөхцөлөө сонгоно уу'
                      : 'Төлөх'}
                  </button>
                )}
              </center>
            )}
          </div>
        </div>
      </Drawer>

      <ActionDrawer
        type={actionType}
        orderID={id}
        employees={employees}
        open={openAction}
        setIsLoading={setIsLoading}
        onClose={() => setOpenAction(false)}
      />
    </>
  );
};

export default DetailDrawer;
