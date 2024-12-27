import { Modal, Tooltip } from '@/ui';
import { copyClipboard, formatAmount } from '@/lib/helper';
import { CopyIcon } from '@/utils/icons';

const Payment = ({ data, open, setOpen }) => {
  return (
    <Modal
      title='Төлбөр төлөх'
      open={open}
      scrolling
      onClose={() => setOpen(false)}
    >
      <div className='bg-red-100 border-2 border-red-400 rounded-xl p-4.5 mb-6'>
        <b className='text-red-500'>Анхааруулга</b>

        <p>
          Гүйлгээний утга хэсгийг алдаагүй зөв оруулснаар төлөлт амжилттай
          хийгдэхийг анхаарна уу.
          <br />
          <br />
          Төлөлт 10 минутын дотор орно.
        </p>
      </div>

      <ul className='flex flex-col gap-3 -mb-4'>
        <li className='grid sm:grid-cols-[140px_1fr]'>
          <p className='ml-2 sm:ml-0'>Банк</p>
          <p className='bg-light_grey px-3 py-1 rounded-full'>Хаан банк</p>
        </li>

        <li className='grid sm:grid-cols-[140px_1fr]'>
          <p className='ml-2 sm:ml-0'>Дансны дугаар</p>

          <span className='flex justify-between items-center bg-light_grey rounded-full pl-3 pr-2 py-1'>
            <p>5069518766</p>

            <Tooltip
              placement='top'
              content='Дансны дугаар хуулах'
            >
              <button
                className='text_btn'
                onClick={() => copyClipboard('5069518766')}
              >
                <CopyIcon color='var(--primary-color)' />
              </button>
            </Tooltip>
          </span>
        </li>

        <li className='grid sm:grid-cols-[140px_1fr]'>
          <p className='ml-2 sm:ml-0'>Дансны нэр</p>

          <span className='flex justify-between items-center bg-light_grey rounded-full pl-3 pr-2 py-1'>
            <p>Дижитал Финекс</p>

            <Tooltip
              placement='top'
              content='Дансны нэр хуулах'
            >
              <button
                className='text_btn'
                onClick={() => copyClipboard('Дижитал Финекс')}
              >
                <CopyIcon color='var(--primary-color)' />
              </button>
            </Tooltip>
          </span>
        </li>

        <li className='grid sm:grid-cols-[140px_1fr]'>
          <p className='ml-2 sm:ml-0'>Гүйлгээний дүн</p>

          <span className='flex justify-between items-center bg-light_grey rounded-full pl-3 pr-2 py-1'>
            <p>{formatAmount(data?.amt).formatted}</p>

            <Tooltip
              placement='top'
              content='Гүйлгээний дүн хуулах'
            >
              <button
                className='text_btn'
                onClick={() => copyClipboard(data?.amt)}
              >
                <CopyIcon color='var(--primary-color)' />
              </button>
            </Tooltip>
          </span>
        </li>

        <li className='grid sm:grid-cols-[140px_1fr]'>
          <p className='ml-2 sm:ml-0'>Гүйлгээний утга</p>

          <span className='flex justify-between items-center bg-light_grey rounded-full pl-3 pr-2 py-1'>
            <p>{data?.description}</p>

            <Tooltip
              placement='top'
              content='Гүйлгээний утга хуулах'
            >
              <button
                className='text_btn'
                onClick={() => copyClipboard(data?.description)}
              >
                <CopyIcon color='var(--primary-color)' />
              </button>
            </Tooltip>
          </span>
        </li>
      </ul>
    </Modal>
  );
};

export default Payment;
