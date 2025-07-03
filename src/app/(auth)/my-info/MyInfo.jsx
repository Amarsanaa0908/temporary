'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ImCamera } from 'react-icons/im';
import { QRCodeCanvas } from 'qrcode.react';
import { USER_ROLES } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { useMainContext } from '@/context/MainContext';
import { Modal, Photo } from '@/ui';
import Box from '@/utils/Box';
import {
  IdCardIcon,
  KeyIcon,
  MailIcon,
  PencilIcon,
  PhoneIcon,
  QrCodeIcon,
  UserLevel_1,
  UserLevel_2,
  UserLevel_3,
  VerifyFill,
} from '@/utils/icons';
import AdminLayout from '@/layouts/AdminLayout';
import ConfirmNewPhone from '@/components/Modals/ConfirmNewPhone';
import EditProfile from '@/components/Modals/EditProfile';

const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE;

const MyInfo = ({ title }) => {
  const qrRef = useRef(null);
  const router = useRouter();

  const { userInfo, verified } = useMainContext();

  const [which, setWhich] = useState('');
  const [openEdit, setOpenEdit] = useState(false);
  const [newPhoneNumber, setNewPhoneNumber] = useState('');
  const [openCofirmNew, setOpenCofirmNew] = useState(false);
  const [openQR, setOpenQR] = useState(false);

  const openModalHandler = (_which) => {
    setWhich(_which);
    setOpenEdit(true);
  };

  const getUserStatus = (bool) => {
    if (bool) {
      return verified === 'APPROVED';
    }

    if (verified === 'PENDING') {
      return 'Хүлээгдэж байна';
    } else if (verified === 'APPROVED') {
      return 'Баталгаажсан';
    } else {
      return 'Баталгаажуулах';
    }
  };

  const downloadQR = () => {
    const canvas = qrRef.current?.querySelector('canvas');

    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');

      link.href = url;
      link.download = 'my_profile_qr.png';

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
    }
  };

  return (
    <AdminLayout>
      <EditProfile
        which={which}
        data={userInfo}
        open={openEdit}
        showCofirmNew={() => setOpenCofirmNew(true)}
        setNewPhoneNumber={setNewPhoneNumber}
        setOpen={setOpenEdit}
      />

      <ConfirmNewPhone
        newPhoneNumber={newPhoneNumber}
        open={openCofirmNew}
        setOpen={setOpenCofirmNew}
      />

      <div
        className={
          getUserRole() === USER_ROLES.super
            ? ''
            : 'grid lg:grid-cols-[4fr_3fr] xl:grid-cols-[5fr_2fr] gap-4'
        }
      >
        <Box
          title={title}
          subtitle='Та өөрийн мэдээллээ бүрэн зөв оруулсан эсэхээ сайтар нягтална уу'
        >
          <div className='flex flex-col gap-4.5'>
            <div className='flex flex-col items-center gap-4 border rounded-xl p-16'>
              <div className='relative w-16 h-16'>
                <Photo
                  className='w-16 h-16'
                  image={userInfo?.profileImage}
                  avatar
                />

                {getUserRole() === USER_ROLES.individual || (
                  <button
                    className='absolute -bottom-1 -right-1 h-auto p-[6px] rounded-full'
                    onClick={() => openModalHandler('profile')}
                  >
                    <ImCamera size={14} />
                  </button>
                )}
              </div>

              <b className='font-medium'>
                {getUserRole() === USER_ROLES.super
                  ? 'SUPER ADMIN'
                  : `${
                      userInfo?.lastName && userInfo?.firstName
                        ? userInfo?.lastName + ' ' + userInfo?.firstName
                        : 'Хоосон'
                    }`}
              </b>
            </div>

            <div className='grid sm:grid-cols-2 gap-4.5'>
              <button
                className='normal_btn w-full h-auto flex-col items-start rounded-xl p-4 hover:border-0 hover:shadow-md'
                onClick={() => openModalHandler('phoneNumber')}
              >
                <div className='w-full flex justify-between'>
                  <PhoneIcon />
                  <PencilIcon />
                </div>

                <p className='text-dark font-medium mt-4'>Утасны дугаар</p>
                <p className='text-gray-400'>Шинэчлэх</p>
              </button>

              <button
                className='normal_btn w-full h-auto flex-col items-start rounded-xl p-4 hover:border-0 hover:shadow-md'
                onClick={() => openModalHandler('new_email')}
              >
                <div className='w-full flex justify-between'>
                  <MailIcon />
                  <PencilIcon />
                </div>

                <p className='text-dark font-medium mt-4'>Имэйл</p>
                <p className='text-gray-400'>Шинэчлэх</p>
              </button>

              <button
                className='normal_btn w-full h-auto flex-col items-start rounded-xl p-4 hover:border-0 hover:shadow-md'
                onClick={() => openModalHandler('password')}
              >
                <div className='w-full flex justify-between'>
                  <KeyIcon />
                  <PencilIcon />
                </div>

                <p
                  className='text-dark font-medium mt-4'
                  onClick={() => openModalHandler('password')}
                >
                  Нууц үг
                </p>
                <p className='text-gray-400'>Шинэчлэх</p>
              </button>

              <button
                className={[
                  'normal_btn w-full h-auto flex-col items-start rounded-xl p-4 hover:border-0 hover:shadow-md',
                  getUserStatus(true) ? 'pointer-events-none' : '',
                ].join(' ')}
                onClick={() =>
                  router.push('/register/verification?from=my_info')
                }
              >
                <div className='w-full flex justify-between'>
                  <IdCardIcon />
                  {getUserStatus(true) || <PencilIcon />}
                </div>

                <p className='text-dark font-medium mt-4'>Бичиг баримт</p>
                <p
                  className={
                    getUserStatus(true) ? 'text-primary' : 'text-main_orange'
                  }
                >
                  {getUserStatus()}
                </p>
              </button>

              <Modal
                title='QR код үүсгэх'
                open={openQR}
                widthFit
                okText='Татах'
                onOK={downloadQR}
                onClose={() => setOpenQR(false)}
              >
                <div className='flex flex-col gap-5 items-center px-6 mt-2'>
                  <div ref={qrRef}>
                    <QRCodeCanvas
                      size={198}
                      value={`timex://profile/id=${userInfo?.userId}`}
                    />
                  </div>

                  <p className='text-sm text-center'>
                    Таны QR код амжилттай үүсгэгдлээ!
                  </p>
                </div>
              </Modal>
              <button
                className='normal_btn w-full h-auto flex-col items-start rounded-xl p-4 hover:border-0 hover:shadow-md'
                onClick={() => setOpenQR(true)}
              >
                <QrCodeIcon />

                <p className='text-dark font-medium mt-4'>QR код үүсгэх</p>
                <p className='text-gray-400'>Татаж авах</p>
              </button>
            </div>
          </div>
        </Box>

        {getUserRole() === USER_ROLES.super || (
          <Box noDivider>
            <div className='!h-full xl:!h-profile_body_box flex flex-col justify-between gap-20 xl:gap-0'>
              <ul>
                <li className='flex lg:flex-col xl:flex-row items-center lg:items-start xl:items-center gap-3 lg:gap-1 xl:gap-3'>
                  <div className='relative w-fit h-fit'>
                    <UserLevel_1 size={42} />

                    <b className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                      1
                    </b>
                  </div>

                  <div>
                    <b className='text-sm xl:text-base'>Утасны дугаар</b>
                    <p className='text-sm'>Баталгаажуулах код хүлээн авах</p>
                  </div>
                </li>

                <li className='w-1 h-8 bg-primary rounded-full ml-5 my-2' />

                <li className='flex lg:flex-col xl:flex-row items-center lg:items-start xl:items-center gap-3 lg:gap-1 xl:gap-3'>
                  <div className='relative w-fit h-fit'>
                    <UserLevel_2 size={42} />

                    <b className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                      2
                    </b>
                  </div>

                  <div>
                    <b className='text-sm xl:text-base'>
                      Байгууллагын тохиргоо
                    </b>
                    <p className='text-sm'>Мэдээллээ бүрэн оруулах</p>
                  </div>
                </li>

                <li className='w-1 h-8 bg-primary rounded-full ml-5 my-2' />

                <li className='flex lg:flex-col xl:flex-row items-center lg:items-start xl:items-center gap-3 lg:gap-1 xl:gap-3'>
                  <div className='relative w-fit h-fit'>
                    <UserLevel_3 size={42} />

                    <b className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                      3
                    </b>
                  </div>

                  <div>
                    <b className='text-sm xl:text-base'>Бичиг баримт</b>
                    <p className='text-sm'>Бичиг баримт баталгаажуулах</p>
                  </div>
                </li>

                <li className='w-1 h-8 bg-primary rounded-full ml-5 my-2' />

                <li className='flex lg:flex-col xl:flex-row items-center lg:items-start xl:items-center gap-3 lg:gap-1 xl:gap-3'>
                  <div className='w-fit h-fit'>
                    <VerifyFill size={42} />
                  </div>

                  <div>
                    <b className='text-sm xl:text-base'>Баталгаажсан</b>
                    <p className='text-sm'>Бүрэн баталгаажсан байна</p>
                  </div>
                </li>
              </ul>

              <div>
                <b className='block my-2'>Танд асуудал тулгарсан уу? 🤔</b>
                <p className='text-gray-500'>
                  Бидэнтэй холбоо бариарай, бид танд туслах болно.
                </p>

                <a
                  className='block w-fit border rounded-2xl px-2 py-1 mt-3'
                  href={`tel:${CONTACT_PHONE}`}
                >
                  {CONTACT_PHONE}
                </a>
              </div>
            </div>
          </Box>
        )}
      </div>
    </AdminLayout>
  );
};

export default MyInfo;
