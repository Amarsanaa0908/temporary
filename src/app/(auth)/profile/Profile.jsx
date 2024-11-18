'use client';

import { useEffect, useState } from 'react';
import { ImCamera } from 'react-icons/im';
import { useMainContext } from '@/context/MainContext';
import { formatNumberSpace, getIfEmpty } from '@/lib/helper';
import { getRole } from '@/lib/auth';
import { PencilIcon } from '@/utils/icons';
import { Photo } from '@/ui';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import EditProfile from '@/components/Modals/EditProfile';

const Profile = ({ title }) => {
  const { userInfo } = useMainContext();

  const [role, setRole] = useState('');
  const [which, setWhich] = useState('');
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    setRole(getRole());
  }, []);

  const openModalHandler = (_which) => {
    setWhich(_which);
    setOpenModal(true);
  };

  return (
    <AdminLayout>
      <EditProfile
        which={which}
        data={userInfo}
        open={openModal}
        setOpen={setOpenModal}
      />

      <Box
        title={title}
        widthFit
      >
        <center>
          <div className='relative w-[68px] h-[68px]'>
            <Photo
              width={68}
              height={68}
              image={userInfo?.profileImage}
              defaultImage='/default_avatar.svg'
              rounded
            />

            <button
              className='absolute -bottom-1 -right-1 h-auto p-[6px] rounded-full'
              onClick={() => openModalHandler('profile')}
            >
              <ImCamera size={14} />
            </button>
          </div>
        </center>

        <ul className='w-full flex flex-col gap-3 mt-4'>
          <li className='flex items-center border-b pb-3'>
            <div className='flex flex-col lg:flex-row'>
              <p className='w-40 text-gray-500'>Нэр</p>
              <b className='lg:w-96 font-medium'>
                {role === 'SUPER_ADMIN'
                  ? 'SUPER ADMIN'
                  : `${userInfo?.lastName} ${userInfo?.firstName}`}
              </b>
            </div>
          </li>

          <li className='relative flex justify-between md:justify-start items-center border-b pb-3'>
            <div className='flex flex-col lg:flex-row'>
              <p className='w-40 text-gray-500'>Утасны дугаар</p>
              <b className='lg:w-96 font-medium'>
                {getIfEmpty(userInfo?.phoneNumber)}
              </b>
            </div>

            <button
              className='normal_btn absolute right-0'
              onClick={() => openModalHandler('phoneNumber')}
            >
              <PencilIcon color='var(--primary-color)' />
            </button>
          </li>

          <li className='relative flex justify-between md:justify-start items-center border-b pb-3'>
            <div className='flex flex-col lg:flex-row'>
              <p className='w-40 text-gray-500'>И-Мэйл</p>
              <b className='lg:w-96 font-medium'>
                {getIfEmpty(userInfo?.email)}
              </b>
            </div>

            <button
              className='normal_btn absolute right-0'
              onClick={() => openModalHandler('email')}
            >
              <PencilIcon color='var(--primary-color)' />
            </button>
          </li>

          <li className='relative flex justify-between md:justify-start items-center border-b pb-3'>
            <div className='flex flex-col lg:flex-row'>
              <p className='w-40 text-gray-500'>Дансны мэдээлэл</p>
              <b className='lg:w-96 font-medium'>
                {formatNumberSpace(getIfEmpty(userInfo?.accountNumber))}
              </b>
            </div>

            <button
              className='normal_btn absolute right-0'
              onClick={() => openModalHandler('accountInfo')}
            >
              <PencilIcon color='var(--primary-color)' />
            </button>
          </li>

          <li className='relative flex justify-between sm:justify-start items-center'>
            <div className='flex flex-col lg:flex-row'>
              <p className='w-40 text-gray-500'>Нууц үг</p>
              <b className='lg:w-96 font-medium'>••••••</b>
            </div>

            <button
              className='normal_btn absolute right-0'
              onClick={() => openModalHandler('password')}
            >
              <PencilIcon color='var(--primary-color)' />
            </button>
          </li>
        </ul>
      </Box>
    </AdminLayout>
  );
};

export default Profile;
