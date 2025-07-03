import { apiList, callPatch } from '@/axios/api';
import { createUUID, formatAmount } from '@/lib/helper';
import { Modal, Photo } from '@/ui';
import { CardMinusIcon, CardPlusIcon } from '@/utils/icons';

const PayBill = ({
  open,
  invoice = { orderID: '', id: '', qrCode: '', banks: [] },
  hideAlert = false,
  onClose,
  totalAmount,
}) => {
  const calculateAmount = () => {
    let commission;
    let amount;

    commission = totalAmount().int / 100;
    amount = totalAmount().int - commission;

    return { commission, amount };
  };

  const checkPaymentOnClick = () => {
    const { id, orderID } = invoice;

    callPatch(`${apiList.guest}/invoice?id=${id}`).then((res) => {
      if (res?.status) {
        callPatch(`${apiList.guest}/status`, {
          id: orderID,
          status: 'ORDER_STATUS_ACTIVE',
        }).then((statusRes) => {
          if (statusRes?.status) {
            window.location.replace(`/thanks?id=${orderID}`);
          }
        });
      }
    });
  };

  return (
    <Modal
      open={open}
      cancelText='Гарах'
      noCloseIcon
      okText='Төлбөр шалгах'
      onOK={checkPaymentOnClick}
      onCancel={onClose}
    >
      {invoice?.id ? (
        <div className='flex flex-col gap-3'>
          <center>
            <Photo
              className='w-44'
              image={`data:image/jpeg;charset=utf-8;base64, ${invoice.qrCode}`}
              noIMG_URL
            />
          </center>

          <span className='flex flex-col items-center gap-0'>
            <p>Төлөлт хийх дүн:</p>
            <b className='text-center text-primary text-lg leading-none'>
              {totalAmount().string}
            </b>
          </span>

          {hideAlert || (
            <ul className='flex justify-between bg-light_grey text-sm border rounded-xl p-4.5'>
              <li>
                <CardMinusIcon />

                <p className='text-gray-500 my-1'>Qpay шимтгэл 1.0%</p>
                <b>{formatAmount(calculateAmount().commission).formatted}</b>
              </li>

              <li>
                <CardPlusIcon />

                <p className='text-gray-500 my-1'>Дансанд орох дүн</p>
                <b>{formatAmount(calculateAmount().amount).formatted}</b>
              </li>
            </ul>
          )}

          {invoice.banks.length > 0 && (
            <div className='flex lg:hidden flex-col gap-3 text-center mt-4'>
              <b>Та төлбөр төлөх аппаа сонгоно уу</b>

              <div className='grid grid-cols-4 gap-x-3 gap-y-8'>
                {invoice.banks.map((bank) => (
                  <button
                    key={createUUID()}
                    className='text_btn hover:opacity-40'
                    onClick={() => window.open(bank.link, '_blank')}
                  >
                    <Photo
                      className='w-12 h-12'
                      image={bank.logo}
                      noIMG_URL
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <center>Дахин оролдоно уу</center>
      )}
    </Modal>
  );
};

export default PayBill;
