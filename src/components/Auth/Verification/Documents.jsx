'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { USER_STATUS } from '@/lib/constants';
import { createUUID } from '@/lib/helper';
import { useMainContext } from '@/context/MainContext';
import { Modal, PhotoUploader, Switch } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const Documents = ({ isOrga, setStatus }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fromAnotherPage = searchParams.get('from');

  const { fetchUserStatus } = useMainContext();

  const [isLoading, setIsLoading] = useState(false);
  const [file1, setFile1] = useState('');
  const [file2, setFile2] = useState('');
  const [file3, setFile3] = useState('');
  const [file4, setFile4] = useState('');
  const [isLicense, setIsLicensed] = useState(false);

  let IMG_ASPECT;

  if (isOrga) {
    IMG_ASPECT = 1 / 1.41;
  } else {
    IMG_ASPECT = 3.375 / 2.125;
  }

  const skipHandler = () => {
    Modal.warning({
      width: 480,
      content:
        'Системээр дамжуулан төлбөр тооцоо хийх бол бүртгэлээ баталгаажуулах шаардлагатай болохыг анхаарна уу!',
      yesText: 'Ойлголоо',
      hiddenNoButton: true,
      yesOnClick: (id) =>
        callPost(`${apiList.user}/file/skip`).then((res) => {
          if (res?.status) {
            fetchUserStatus();
            Modal.hide(id);

            router.push('/dashboard');
          }
        }),
    });
  };

  const sendOnClick = () => {
    setIsLoading(true);

    const formData = new FormData();

    formData.append('file1', file1);
    formData.append('file2', file2);
    formData.append('isLicense', isLicense);

    isLicense && formData.append('file3', file3);
    isLicense && formData.append('file4', file4);

    callPost(`${apiList.user}/file`, formData).then((res) => {
      if (res?.status) {
        setStatus(USER_STATUS.fileCheck);
        fetchUserStatus();
      }

      setIsLoading(false);
    });
  };

  const renderSecondFiles = () => {
    if (isOrga) {
      return (
        <div>
          <div className='flex items-center gap-2 mb-2'>
            Тусгай зөвшөөрөлтэй эсэх
            <Switch
              checked={isLicense}
              onChange={() => setIsLicensed((prev) => !prev)}
            />
          </div>

          {isLicense && (
            <div className='w-full grid sm:grid-cols-2 sm:gap-8 lg:gap-0'>
              <div>
                <b>1. Тусгай зөвшөөрөл (Нүүр)</b>

                <PhotoUploader
                  id={createUUID()}
                  className='h-72'
                  aspect={IMG_ASPECT}
                  noIMG_URL
                  getUploadedIMG={setFile3}
                />
              </div>

              <div className='mt-4 sm:mt-0'>
                <b>2. Тусгай зөвшөөрөл (Ар)</b>

                <PhotoUploader
                  id={createUUID()}
                  className='h-72'
                  aspect={IMG_ASPECT}
                  noIMG_URL
                  getUploadedIMG={setFile4}
                />
              </div>
            </div>
          )}
        </div>
      );
    }
  };

  return (
    <div className='lg:w-[800px] flex flex-col gap-6 bg-white border rounded-4.5 p-4.5 m-4.5'>
      <b className='text-lg'>Бичиг баримт баталгаажуулах</b>

      <div className='w-full grid sm:grid-cols-2 sm:gap-8 lg:gap-0 -mt-3'>
        <div>
          <b>1. {isOrga ? 'Гэрчилгээ' : 'Иргэний үнэмлэх'} (Нүүр)</b>

          <PhotoUploader
            id={createUUID()}
            className={isOrga ? 'h-72' : 'h-40'}
            aspect={IMG_ASPECT}
            noIMG_URL
            getUploadedIMG={setFile1}
          />
        </div>

        <div className='mt-4 sm:mt-0'>
          <b>2. {isOrga ? 'Гэрчилгээ' : 'Иргэний үнэмлэх'} (Ар)</b>

          <PhotoUploader
            id={createUUID()}
            className={isOrga ? 'h-72' : 'h-40'}
            aspect={IMG_ASPECT}
            noIMG_URL
            getUploadedIMG={setFile2}
          />
        </div>
      </div>

      {renderSecondFiles()}

      <div className='flex gap-4.5'>
        <button
          className='w-full rounded-full'
          disabled={isLoading}
          onClick={sendOnClick}
        >
          {isLoading ? <span className='load_spinner w-4' /> : 'Илгээх'}
        </button>

        {isOrga || fromAnotherPage ? null : (
          <button
            className='normal_btn w-full rounded-full'
            disabled={isLoading}
            onClick={skipHandler}
          >
            Алгасах
          </button>
        )}
      </div>
    </div>
  );
};

export default Documents;
