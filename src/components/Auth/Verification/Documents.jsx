'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { v4 as uuid } from 'uuid';
import { useAlert } from '@/context/AlertContext';
import { useMainContext } from '@/context/MainContext';
import { PhotoUploader, Switch } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const Documents = ({ isOrga, setStatus }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const fromAnotherPage = searchParams.get('from');

  const { fetchUserStatus } = useMainContext();
  const { showAlert, hideAlert } = useAlert();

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
    showAlert({
      content:
        'Системээр дамжуулан төлбөр тооцоо хийх бол бүртгэлээ баталгаажуулах шаардлагатай болохыг анхаарна уу!',
      yesText: 'Ойлголоо',
      hiddenNoButton: true,
      onYes: () =>
        callPost(`${apiList.user}/file/skip`).then((res) => {
          if (res?.status) {
            hideAlert();
            fetchUserStatus();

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
        setStatus('STATUS_FILE_CHECK');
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
              onChange={setIsLicensed}
            />
          </div>

          {isLicense && (
            <div className='w-full grid sm:grid-cols-2 sm:gap-8 lg:gap-0'>
              <div>
                <b className='font-semibold'>1. Тусгай зөвшөөрөл (Нүүр)</b>

                <PhotoUploader
                  id={uuid()}
                  className='h-72'
                  aspect={IMG_ASPECT}
                  noIMG_URL
                  getUploadedIMG={setFile3}
                />
              </div>

              <div className='mt-4 sm:mt-0'>
                <b className='font-semibold'>2. Тусгай зөвшөөрөл (Ар)</b>

                <PhotoUploader
                  id={uuid()}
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
    <div className='lg:w-[800px] flex flex-col gap-6 bg-white border-2 rounded-4.5 p-4.5 m-4.5'>
      <b className='text-lg'>Бичиг баримт баталгаажуулах</b>

      <div className='w-full grid sm:grid-cols-2 sm:gap-8 lg:gap-0 -mt-3'>
        <div>
          <b className='font-semibold'>
            1. {isOrga ? 'Гэрчилгээ' : 'Иргэний үнэмлэх'} (Нүүр)
          </b>

          <PhotoUploader
            id={uuid()}
            className={isOrga ? 'h-72' : 'h-40'}
            aspect={IMG_ASPECT}
            noIMG_URL
            getUploadedIMG={setFile1}
          />
        </div>

        <div className='mt-4 sm:mt-0'>
          <b className='font-semibold'>
            2. {isOrga ? 'Гэрчилгээ' : 'Иргэний үнэмлэх'} (Ар)
          </b>

          <PhotoUploader
            id={uuid()}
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
