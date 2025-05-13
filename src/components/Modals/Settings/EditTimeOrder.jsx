'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
// import { formatAmount } from '@/lib/helper';
import {
  // Checkbox,
  FormElement,
  // InputAddon,
  InputPrefix,
  Modal,
  Notification,
  Select,
} from '@/ui';
// import { CardMinusIcon, CardPlusIcon } from '@/utils/icons';
import { apiList, callGet, callPost } from '@/axios/api';
import { useMainContext } from '@/context/MainContext';

const schema = Yup.object({
  isPrePayment: Yup.boolean(),
  prePayment: null,
  bankCode: Yup.string().required('Банкны нэрээ оруулна уу'),
  accountNumber: Yup.string().required('Дансны дугаараа оруулна уу'),
  accountName: Yup.string().required('Данс эзэмшигчийн нэрээ оруулна уу'),
  orderOpenDay: null,
  orderCloseDay: null,
  orderCloseHour: null,
  orderCloseMin: null,
  orderEditDay: null,
  orderEditHour: null,
  orderEditMin: null,
});

const EditTimeOrder = ({ data, open, setIsLoading, setOpen }) => {
  const { userInfo, fecthUserInfo, fetchUserStatus } = useMainContext();

  const [bankList, setBankList] = useState([]);

  const {
    formState: { errors },
    control,
    watch,
    // setValue,
    reset,
    getValues,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (open) {
      callGet(`${apiList.ref}filters=["parent_code","BANK"]`).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;
          const _options = items.map((item) => ({
            value: item.code,
            label: item.name,
          }));

          setBankList(_options);
        }
      });

      reset({ ...data, ...userInfo });
    } else {
      reset({});
    }
  }, [open, data, userInfo, reset]);

  // const calculateQpAmount = () => {
  //   if (watch('prePayment')) {
  //     const prePayment = watch('prePayment');

  //     const qp = prePayment / 100;
  //     const acc = prePayment - qp;

  //     return {
  //       qp: formatAmount(qp).formatted,
  //       acc: formatAmount(acc).formatted,
  //     };
  //   }
  // };

  const onClose = () => {
    setOpen(false);
    reset({});
  };

  const saveHandler = () => {
    setIsLoading(true);

    if (watch('isPrePayment')) {
      if (watch('prePayment') > 0) {
        const DATA = {
          isPrePayment: true,
          prePayment: parseFloat(getValues('prePayment')),
          bankCode: getValues('bankCode'),
          accountNumber: getValues('accountNumber'),
          accountName: getValues('accountName'),
          orderOpenDay: parseFloat(getValues('orderOpenDay')),
          orderCloseDay: parseFloat(getValues('orderCloseDay')),
          orderCloseHour: parseFloat(getValues('orderCloseHour')),
          orderCloseMin: parseFloat(getValues('orderCloseMin')),
          orderEditDay: parseFloat(getValues('orderEditDay')),
          orderEditHour: parseFloat(getValues('orderEditHour')),
          orderEditMin: parseFloat(getValues('orderEditMin')),
        };

        callPost(`${apiList.order}/conf/`, DATA, true).then((res) => {
          if (res?.status) {
            onClose();

            fetchUserStatus();
            fecthUserInfo();
          } else if (res.msg[0] === 'CONTRACT_ERROR') {
            Modal.warning({
              width: 620,
              content: (
                <span>
                  <p>
                    Уучлаарай, та TIMEX цаг захиалгын системийн төлбөрийн
                    хэрэгслийг ашиглахын тулд манай дээр биечлэн ирж цаасан
                    гэрээ байгуулсан байх шаарлагатай.
                  </p>

                  <p className='font-medium sm:text-end mt-2'>
                    {CONTACT_PHONE}
                  </p>
                </span>
              ),
              yesText: 'Ойлголоо',
              hideNoButton: true,
              yesOnClick: Modal.hide,
            });
          } else {
            Notification.error({ desc: res.msg[0] });
          }

          setIsLoading(false);
        });
      }
    } else {
      const DATA = {
        // isPrePayment: false,
        bankCode: getValues('bankCode'),
        accountNumber: getValues('accountNumber'),
        accountName: getValues('accountName'),
        orderOpenDay: parseFloat(getValues('orderOpenDay')),
        orderCloseDay: parseFloat(getValues('orderCloseDay')),
        orderCloseHour: parseFloat(getValues('orderCloseHour')),
        orderCloseMin: parseFloat(getValues('orderCloseMin')),
        orderEditDay: parseFloat(getValues('orderEditDay')),
        orderEditHour: parseFloat(getValues('orderEditHour')),
        orderEditMin: parseFloat(getValues('orderEditMin')),
      };

      callPost(`${apiList.order}/conf/`, DATA).then((res) => {
        if (res?.status) {
          onClose();

          fetchUserStatus();
          fecthUserInfo();
        }

        setIsLoading(false);
      });
    }

    // if (
    //   !userInfo?.bankCode &&
    //   !userInfo?.accountNumber &&
    //   !userInfo?.accountName
    // ) {
    //   fetchUserStatus();
    // }
  };

  const onSubmit = () => {
    if (watch('isPrePayment')) {
      Modal.warning({
        width: 520,
        content: (
          <>
            <p className='font-medium'>QPay шимтгэл 1.0%</p>

            <p>
              Системээр дамжуулан хийсэн гүйлгээ тутамд Qpay үйлчилгээний
              шимтгэл хасагдсан дүнгээр таны дансанд орох болохыг анхаарна уу!
            </p>
          </>
        ),
        yesText: 'Ойлголоо',
        noText: 'Хаах',
        yesOnClick: (id) => {
          Modal.hide(id);
          saveHandler();
        },
      });
    } else {
      saveHandler();
    }
  };

  return (
    <Modal
      width={460}
      title='Цаг захиалга'
      open={open}
      enableForm
      onOK={handleSubmit(onSubmit)}
      onClose={onClose}
    >
      <div className='flex flex-col gap-4.5'>
        {/* <div className='flex flex-col gap-2'>
          <FormElement
            label='Цаг баталгаажуулах уу?'
            hideAsterisk
          >
            <Controller
              name='isPrePayment'
              control={control}
              render={() => (
                <Checkbox
                  checked={watch('isPrePayment') || false}
                  onChange={(e) => setValue('isPrePayment', e.target.checked)}
                >
                  <p className='text-primary'>Урьдчилгаа төлбөр авна</p>
                </Checkbox>
              )}
            />
          </FormElement>

          {watch('isPrePayment') && (
            <>
              <FormElement
                label='Цаг баталгаажуулах дүн'
                message={
                  watch('prePayment') > 0 ||
                  'Урьдчилгаа төлбөр авах хувиа оруулна уу'
                }
              >
                <Controller
                  name='prePayment'
                  control={control}
                  defaultValue={watch('prePayment')}
                  render={({ field: { onChange, value } }) => {
                    const handleChange = (e) => {
                      const { value } = e.target;

                      if (
                        value === '' ||
                        (Number(value) <= 50 && /^\d*$/.test(value))
                      ) {
                        onChange(value);
                      }
                    };

                    return (
                      <InputAddon
                        id='prePayment'
                        after='%'
                        placeholder='Урьдчилгаа төлбөр авах хувь'
                        value={value > 0 ? value : ''}
                        noArrow
                        onChange={handleChange}
                      />
                    );
                  }}
                />
              </FormElement>

              <ul className='list-disc flex flex-col gap-2 bg-grey text-sm text-justify rounded-xl py-4.5'>
                <li className='mx-8'>
                  Хэрэглэгчийн цаг захиалсан үйлчилгээний нийт үнийн дүнгээс
                  дээрх хувиар тооцож урьдчилгаа төлбөрийг бодно.
                </li>
                <li className='mx-8'>
                  Timex-ээр дамжуулсан урьдчилгаа төлбөрөөс QPay үйлчилгээний
                  1.0%-ийн шимтгэл хасагдсан дүнгээр даны дансанд тухай бүр шууд
                  орно.
                </li>
                <li className='mx-8'>
                  Цаг баталгаажуулах урьдчилгаа төлбөрийг үйлчилгээний төлбөрөөс
                  хасаж тооцно уу!
                </li>

                <div className='text-base text-start ml-4.5 mt-2'>
                  Үйлчилгээний төлбөр - Урьдчилгаа төлбөр = Үлдэгдэл төлбөр
                </div>

                <ul className='flex flex-col gap-1 mx-4.5'>
                  <li className='flex justify-between'>
                    <p>Үйлчилгээний төлбөр:</p>
                    <p>300’000₮</p>
                  </li>

                  <li className='flex justify-between'>
                    <p>Урьдчилгаа төлбөр:</p>
                    <p className='text-red-500'>-30’000₮</p>
                  </li>

                  <li className='flex justify-between text-primary'>
                    <p>Үлдэгдэл(Хэрэглэгчээс авах) төлбөр:</p>
                    <p>270’000₮</p>
                  </li>
                </ul>
              </ul>

              <ul className='grid grid-cols-2 gap-4.5 bg-grey rounded-xl p-4.5'>
                <li>
                  <CardMinusIcon />

                  <p className='text-gray-500 my-1'>Qpay шимтгэл 1.0%</p>
                  <b>{calculateQpAmount() ? calculateQpAmount().qp : '---'}</b>
                </li>

                <li>
                  <CardPlusIcon />

                  <p className='text-gray-500 my-1'>Дансанд орох дүн</p>
                  <b>{calculateQpAmount() ? calculateQpAmount().acc : '---'}</b>
                </li>
              </ul>
            </>
          )}
        </div> */}

        <div>
          <p className='font-medium mb-1'>Банкны мэдээлэл</p>

          <div className='flex flex-col gap-3'>
            <FormElement
              label='Банкны нэр'
              message={errors.bankCode?.message}
            >
              <Controller
                name='bankCode'
                control={control}
                defaultValue={watch('bankCode')}
                render={({ field: { onChange, value } }) => (
                  <Select
                    options={bankList}
                    value={value > 0 ? value : ''}
                    onChange={(sel) => onChange(sel && sel.value)}
                  />
                )}
              />
            </FormElement>

            <FormElement
              label='Дансны дугаар'
              message={errors.accountNumber?.message}
            >
              <Controller
                name='accountNumber'
                control={control}
                defaultValue={watch('accountNumber') ?? ''}
                render={({ field }) => (
                  <input
                    className='w-full'
                    {...field}
                  />
                )}
              />
            </FormElement>

            <FormElement
              label='Данс эзэмшигчийн нэр'
              message={errors.accountName?.message}
            >
              <Controller
                name='accountName'
                control={control}
                defaultValue={watch('accountName') ?? ''}
                render={({ field }) => (
                  <input
                    className='w-full'
                    {...field}
                  />
                )}
              />
            </FormElement>
          </div>
        </div>

        <div>
          <div className='flex items-center gap-1 text-sm mb-1'>
            <b className='text-base font-medium'>Захиалга нээх хугацаа</b>
            /-н өмнө/
          </div>

          <FormElement hideAsterisk>
            <Controller
              name='orderOpenDay'
              control={control}
              defaultValue={watch('orderOpenDay')}
              render={({ field: { onChange, value } }) => (
                <InputPrefix
                  id='orderOpenDay'
                  placeholder='90'
                  after={<p className='whitespace-nowrap pr-1'>хоног</p>}
                  type='number'
                  value={value > 0 ? value : ''}
                  rounded
                  onChange={onChange}
                />
              )}
            />
          </FormElement>
        </div>

        <div>
          <div className='flex items-center gap-1 text-sm mb-1'>
            <b className='text-base font-medium'>Захиалга хаах хугацаа</b>
            /-н өмнө/
          </div>

          <div className='grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2'>
            <span className='col-span-2 md:col-span-1'>
              <FormElement hideAsterisk>
                <Controller
                  name='orderCloseDay'
                  control={control}
                  defaultValue={watch('orderCloseDay')}
                  render={({ field: { onChange, value } }) => (
                    <InputPrefix
                      id='orderCloseDay'
                      placeholder='---'
                      after={<p className='whitespace-nowrap pr-1'>хоног</p>}
                      type='number'
                      value={value > 0 ? value : ''}
                      rounded
                      onChange={onChange}
                    />
                  )}
                />
              </FormElement>
            </span>

            <FormElement hideAsterisk>
              <Controller
                name='orderCloseHour'
                control={control}
                defaultValue={watch('orderCloseHour')}
                render={({ field: { onChange, value } }) => (
                  <InputPrefix
                    id='orderCloseHour'
                    placeholder='---'
                    after={<p className='whitespace-nowrap pr-1'>цаг</p>}
                    type='number'
                    value={value > 0 ? value : ''}
                    rounded
                    onChange={onChange}
                  />
                )}
              />
            </FormElement>

            <FormElement hideAsterisk>
              <Controller
                name='orderCloseMin'
                control={control}
                defaultValue={watch('orderCloseMin')}
                render={({ field: { onChange, value } }) => (
                  <InputPrefix
                    id='orderCloseMin'
                    placeholder='30'
                    after={<p className='whitespace-nowrap pr-1'>минут</p>}
                    type='number'
                    value={value > 0 ? value : ''}
                    rounded
                    onChange={onChange}
                  />
                )}
              />
            </FormElement>
          </div>
        </div>

        <div>
          <div className='flex flex-wrap items-center gap-1 text-sm mb-1'>
            <b className='text-base font-medium whitespace-nowrap'>
              Захиалга өөрчлөх боломжит хугацаа
            </b>
            <p className='whitespace-nowrap'>/-н өмнө/</p>
          </div>

          <div className='grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2'>
            <span className='col-span-2 md:col-span-1'>
              <FormElement hideAsterisk>
                <Controller
                  name='orderEditDay'
                  control={control}
                  defaultValue={watch('orderEditDay')}
                  render={({ field: { onChange, value } }) => (
                    <InputPrefix
                      id='orderEditDay'
                      placeholder='---'
                      after={<p className='whitespace-nowrap pr-1'>хоног</p>}
                      type='number'
                      value={value > 0 ? value : ''}
                      rounded
                      onChange={onChange}
                    />
                  )}
                />
              </FormElement>
            </span>

            <FormElement hideAsterisk>
              <Controller
                name='orderEditHour'
                control={control}
                defaultValue={watch('orderEditHour')}
                render={({ field: { onChange, value } }) => (
                  <InputPrefix
                    id='orderEditHour'
                    placeholder='3'
                    after={<p className='whitespace-nowrap pr-1'>цаг</p>}
                    type='number'
                    value={value > 0 ? value : ''}
                    rounded
                    onChange={onChange}
                  />
                )}
              />
            </FormElement>

            <FormElement hideAsterisk>
              <Controller
                name='orderEditMin'
                control={control}
                defaultValue={watch('orderEditMin')}
                render={({ field: { onChange, value } }) => (
                  <InputPrefix
                    id='orderEditMin'
                    placeholder='---'
                    after={<p className='whitespace-nowrap pr-1'>минут</p>}
                    type='number'
                    value={value > 0 ? value : ''}
                    rounded
                    onChange={onChange}
                  />
                )}
              />
            </FormElement>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default EditTimeOrder;
