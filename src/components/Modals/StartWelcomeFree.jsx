'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { IoInfinite } from 'react-icons/io5';
import { getToken } from '@/lib/auth';
import { Modal } from '@/ui';
import { ThunderIcon } from '@/utils/icons';
import { useMainContext } from '@/context/MainContext';

const WELCOME_START_DATE = process.env.NEXT_PUBLIC_WELCOME_START_DATE;
const WELCOME_END_DATE = process.env.NEXT_PUBLIC_WELCOME_END_DATE;

const StartWelcomeFree = ({ open, setOpen }) => {
  const router = useRouter();

  const { activeWelcomeFree } = useMainContext();

  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState('');

  useEffect(() => {
    setToken(getToken());
  }, []);

  const onClose = () => {
    if (!isLoading) setOpen(false);
  };

  const activateOnClick = () => {
    setIsLoading(true);

    if (token) {
      activeWelcomeFree(setIsLoading);
    } else {
      router.push('/login?from=activate_welcome');
    }
  };

  return (
    <Modal
      width={480}
      open={open}
      onClose={onClose}
      noCloseIcon
      noPadding
    >
      <div className='bg-[linear-gradient(192deg,#000000_-14.36%,#333333_52.52%,#f3f3f3_122.64%)] rounded-3xl p-[2px]'>
        <div className='bg-[url("/images/welcome_promo_cover.svg")] bg-[50%_72%] bg-cover text-white border-2 border-dark rounded-3xl p-4'>
          <p className='text-xl font-medium mb-6'>Баталгаажуулах</p>

          <div className='flex flex-col gap-8 text-sm'>
            <div className='flex justify-between gap-4.5'>
              <div className='flex items-center gap-3'>
                <span className='min-w-10 h-10 flex justify-center items-center border-2 rounded-full'>
                  <ThunderIcon color='white' />
                </span>

                <span className='flex flex-col'>
                  <p className='text-xs text-gray-500 whitespace-nowrap'>
                    Багцын нэр
                  </p>
                  <b>Welcome free</b>
                </span>
              </div>

              <div className='flex flex-col items-end text-end'>
                <p className='text-xs text-gray-500'>Үргэлжлэх хугацаа</p>
                <b>
                  {WELCOME_START_DATE} ~ {WELCOME_END_DATE}
                </b>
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
                disabled={isLoading}
                onClick={onClose}
              >
                Цуцлах
              </button>

              <button
                className='group normal_btn w-full bg-white border-none rounded-2xl hover:bg-[linear-gradient(90deg,#FF0000,#0073FF)]'
                disabled={isLoading}
                onClick={activateOnClick}
              >
                {isLoading ? (
                  <span className='load_spinner w-4' />
                ) : (
                  <b className='bg-[linear-gradient(90deg,#FF0000,#0073FF)] bg-clip-text text-transparent group-hover:text-white'>
                    Идэвхжүүлэх
                  </b>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default StartWelcomeFree;
