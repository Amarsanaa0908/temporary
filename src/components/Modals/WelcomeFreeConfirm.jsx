import { IoInfinite } from 'react-icons/io5';
import { Modal } from '@/ui';
import { ThunderIcon } from '@/utils/icons';

const WelcomeFreeConfirm = ({ open, setOpen }) => {
  return (
    <Modal
      width={480}
      open={open}
      onClose={() => setOpen(false)}
      noCloseIcon
      noSpace
    >
      <div className='bg-[linear-gradient(192deg,#000000_-14.36%,#333333_52.52%,#f3f3f3_122.64%)] rounded-3xl p-[2px]'>
        <div className='bg-[url("/images/welcome_promo_cover.svg")] bg-[50%_72%] bg-cover text-white border-2 border-dark rounded-3xl p-4'>
          <p className='text-xl font-medium mb-6'>Баталгаажуулах</p>

          <div className='flex flex-col gap-8 text-sm'>
            <div className='flex justify-between'>
              <div className='flex items-center gap-2'>
                <div className='w-10 h-10 flex justify-center items-center border-2 rounded-full'>
                  <ThunderIcon color='white' />
                </div>

                <span className='flex flex-col'>
                  <p className='text-xs text-gray-500'>Багцын нэр</p>
                  <b>Welcome free</b>
                </span>
              </div>

              <div className='flex flex-col items-end'>
                <p className='text-xs text-gray-500'>Үргэлжлэх хугацаа</p>
                <b>2025-01-01 ~ 2025-06-01</b>
              </div>
            </div>

            <span className='w-full h-[1px] bg-zinc-800' />

            <ul className='flex flex-col gap-2 '>
              <li className='flex justify-between'>
                <p>Багцын төлбөр</p>
                <p>0₮</p>
              </li>

              <li className='flex justify-between'>
                <p>Бүртгэх боломжтой ажилтан</p>
                <p>1</p>
              </li>

              <li className='flex justify-between'>
                <p>Бүртгэх боломжтой үйлчилгээ</p>
                <p>8</p>
              </li>

              <li className='flex justify-between items-center'>
                <p>Хүлээн авах захиалгын тоо</p>
                <IoInfinite />
              </li>
            </ul>

            <div className='flex gap-4'>
              <button
                className='normal_btn w-full bg-transparent text-white border-gray-500 rounded-2xl'
                onClick={() => setOpen(false)}
              >
                Цуцлах
              </button>

              <button className='normal_btn w-full bg-white rounded-2xl'>
                <b className='bg-[linear-gradient(90deg,#FF0000,#0073FF)] bg-clip-text text-transparent'>
                  Идэвхжүүлэх
                </b>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default WelcomeFreeConfirm;
