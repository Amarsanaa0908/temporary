'use client';

import { useEffect, useState } from 'react';
import { createUUID } from '@/lib/helper';
import { Modal, Photo } from '..';
import CropperModal from './CropperModal';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;
const NO_IMAGE = '/images/no_image.png';

let IMGKEY = 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
  const random = (Math.random() * 16) | 0;
  const res = char === 'x' ? random : (random & 0x3) | 0x8;

  return res.toString(16);
});

const PhotoUploader = ({
  id,
  className = '',
  initial,
  aspect,
  noIMG_URL = false,
  avatar = false,
  rounded = false,
  center = false,
  getUploadedIMG,
}) => {
  const INPUT_ID = 'PHOTO_INPUT' + `${id ? `__${id}` : createUUID()}`;

  const [isLoading, setIsLoading] = useState(true);
  const [openCropper, setOpenCropper] = useState(false);
  const [file, setFile] = useState();
  const [image, setImage] = useState(NO_IMAGE);
  const [noneIMG, setNoneIMG] = useState(true);

  useEffect(() => {
    if (initial) {
      const _default = noIMG_URL ? initial : IMG_URL + initial;

      setImage(_default);
      setNoneIMG(false);
    } else {
      setImage(NO_IMAGE);
      setNoneIMG(true);
    }

    setIsLoading(false);
  }, [initial, noIMG_URL]);

  const beforeUpload = (file) => {
    const isJpgOrPng =
      file?.type === 'image/jpeg' || file?.type === 'image/png';
    const isSize5M = file?.size / 1024 / 1024 < 5;

    if (!isJpgOrPng && !isSize5M) {
      Modal.warning({
        width: 520,
        content: (
          <p>
            Ихдээ <b>5MB</b> багтаамжтай, <b>PNG / JPG / JPEG</b> форматтай файл
            байх ёстой
          </p>
        ),
        yesText: 'Ойлголоо',
        hideNoButton: true,
        yesOnClick: Modal.hide,
      });

      return false;
    }

    if (!isJpgOrPng) {
      Modal.warning({
        content: (
          <p>
            Формат нь <b>PNG / JPG / JPEG</b> байх ёстой
          </p>
        ),
        widthFit: true,
        yesText: 'Ойлголоо',
        hideNoButton: true,
        yesOnClick: Modal.hide,
      });

      return false;
    }

    if (!isSize5M) {
      Modal.warning({
        content: (
          <p>
            Багтаамж нь ихдээ <b>5MB</b> байх ёстой
          </p>
        ),
        widthFit: true,
        yesText: 'Ойлголоо',
        hideNoButton: true,
        yesOnClick: Modal.hide,
      });

      return false;
    }

    return true;
  };

  const getCropped = (img) => {
    setImage(img);
    setNoneIMG(false);
  };

  const onChange = (e) => {
    const file = e.target.files[0];

    if (beforeUpload(file)) {
      setOpenCropper(true);
      setFile(file);
    }
  };

  return (
    <div
      key={IMGKEY}
      id={id}
      className={[
        'w-fit flex flex-col items-center',
        center ? 'mx-auto' : '',
      ].join(' ')}
    >
      <CropperModal
        open={openCropper}
        file={file}
        aspect={aspect}
        circle={avatar || rounded}
        setOpen={setOpenCropper}
        setCropped={getCropped}
        getUploadedIMG={getUploadedIMG}
      />

      {isLoading ? (
        <span className='load_spinner w-4' />
      ) : (
        <Photo
          className={noneIMG ? 'w-20 h-20' : className}
          image={image}
          avatar={avatar}
          rounded={rounded}
          noIMG_URL
        />
      )}

      <input
        type='file'
        id={INPUT_ID}
        accept='image/jpeg, image/png'
        onChange={onChange}
        onClick={() => (IMGKEY = createUUID())}
      />
      <label
        className='first_btn click_effect rounded-lg py-[2px] px-2 mt-2'
        htmlFor={INPUT_ID}
      >
        Зураг сонгох
      </label>
    </div>
  );
};

export default PhotoUploader;
