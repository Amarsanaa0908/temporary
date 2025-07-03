'use client';

import { useEffect, useState } from 'react';
import {
  disableTipAddEmployee,
  enableTipAddEmployee,
  getTipAddEmployee,
} from '@/lib/helper';
import { DownloadIcon } from '@/utils/icons';
import { Checkbox, Modal, Photo } from '@/ui';

const AddTip = ({
  step,
  open,
  shownAction,
  setIsLoading,
  setOpen,
  setStep,
  showActionHandler,
}) => {
  const [neverSee, setNeverSee] = useState(false);

  useEffect(() => {
    if (open) {
      if (getTipAddEmployee() === 'YES') {
        setNeverSee(true);
      }
    }
  }, [open]);

  const onClose = () => {
    setOpen(false);
    setStep(0);
  };

  const prevOnClick = () => {
    if (step > 1 && step <= 4) {
      setStep(step - 1);
    }
  };

  const nextOnClick = () => {
    if (step === 4) {
      onClose();
      showActionHandler();
    } else {
      setStep(parseInt(step) + 1);
    }
  };

  const neverSeeOnChange = (e) => {
    const { checked } = e.target;

    if (checked) {
      enableTipAddEmployee();
      setIsLoading(true);
    } else {
      disableTipAddEmployee();
      setIsLoading(true);
    }

    setNeverSee(checked);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className='w-full flex flex-col gap-4'>
            <p>
              Ажилтан эхлээд <b>Timex</b> апп татна
            </p>

            <div className='h-64'>
              <Photo
                className='w-full h-full'
                fit='contain'
                image='/images/add_employee_tip_1.svg'
                noIMG_URL
              />
            </div>

            <div className='flex justify-center items-center gap-8'>
              <Photo
                className='w-20 sm:w-32 h-20 sm:h-32'
                image='/images/app_qr_code.png'
                noIMG_URL
              />

              <div className='flex flex-col gap-4'>
                <a
                  href='https://play.google.com/store/apps/details?id=mn.timex.timex'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <Photo
                    className='w-32 sm:w-36'
                    image='/images/store_apple.svg'
                    noIMG_URL
                  />
                </a>

                <a
                  href='https://apps.apple.com/mn/app/timex-mn/id6470434425'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <Photo
                    className='w-32 sm:w-36'
                    image='/images/store_google.svg'
                    noIMG_URL
                  />
                </a>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className='w-full flex flex-col gap-4'>
            <p>
              Ажилтан <b>өөрийн дугаараа</b> оруулаад нууц үг үүсгэх ба{' '}
              <b>6 оронтой баталгаажуулах код</b> оруулснаар бүртгэл
              баталгаажна.
            </p>

            <div className='relative h-[380px] sm:h-[460px]'>
              <Photo
                className='absolute top-0 left-0 w-36 sm:w-44'
                image='/images/add_employee_tip_2.1.svg'
                noIMG_URL
              />
              <Photo
                className='absolute bottom-0 right-0 w-36 sm:w-44'
                image='/images/add_employee_tip_2.2.svg'
                noIMG_URL
              />
            </div>
          </div>
        );

      case 3:
        return (
          <ul className='w-full'>
            <li>Апп дээр бүртгүүлсэн дугаар руу хүсэлт явуулах</li>
            <li></li>
          </ul>
        );

      case 4:
        return (
          <div className='w-full flex flex-col gap-4'>
            <p>Ажилтан аппын мэдэгдэл хэсэг рүү орж хүсэлтийг зөвшөөрөх</p>

            <div className='h-96'>
              <Photo
                className='w-full h-full'
                fit='contaom'
                image='/images/add_employee_tip_4.svg'
                noIMG_URL
              />
            </div>
          </div>
        );
    }
  };

  return (
    step > 0 && (
      <Modal
        title={`Алхам ${step}`}
        width={460}
        open={open}
        onClose={onClose}
      >
        <div className='flex flex-col items-center gap-4'>
          {renderStep()}

          {step === 4 && shownAction && (
            <Checkbox
              checked={neverSee}
              onChange={neverSeeOnChange}
            >
              Дахиж харахгүй
            </Checkbox>
          )}

          <div className='w-full flex gap-3'>
            {step > 1 ? (
              <button
                className='w-full normal_btn gap-1 text-dark'
                onClick={prevOnClick}
              >
                Өмнөх
              </button>
            ) : (
              <a
                className='normal_btn w-full flex justify-center items-center gap-1 text-dark rounded-lg'
                href='https://onelink.to/5ttqsq'
                target='_blank'
                rel='noopener noreferrer'
              >
                <DownloadIcon /> Апп татах
              </a>
            )}

            {(step < 4 || shownAction) && (
              <button
                className='w-full'
                onClick={nextOnClick}
              >
                Дараах
              </button>
            )}
          </div>
        </div>
      </Modal>
    )
  );
};

export default AddTip;
