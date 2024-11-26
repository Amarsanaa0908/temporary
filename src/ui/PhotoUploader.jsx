'use client';

import { useEffect, useState } from 'react';
import { Photo } from '.';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;
const NO_IMAGE = '/images/no_image.png';

const PhotoUploader = ({
  file,
  getFile,
  width,
  avatar = false,
  center = false,
}) => {
  const [inputID, setInputID] = useState('');
  const [currentFile, setCurrentFile] = useState(NO_IMAGE);

  useEffect(() => {
    setInputID(Math.random());

    if (file) {
      setCurrentFile(IMG_URL + file);
    } else {
      setCurrentFile(NO_IMAGE);
    }
  }, [file]);

  const handleFileChanger = (e) => {
    let fileReader = new FileReader();
    let uploadingFile = e.target.files[0];

    fileReader.onloadend = () => {
      getFile(uploadingFile);
      setCurrentFile(fileReader.result);
    };

    if (uploadingFile) {
      fileReader.readAsDataURL(uploadingFile);
    }
  };

  return (
    <div
      className='flex flex-col items-center'
      style={{
        margin: center ? '0 auto' : '',
      }}
    >
      <input
        className='hidden'
        type='file'
        id={inputID}
        accept='image/jpeg, image/png, image/svg+xml, image/gif'
        onChange={handleFileChanger}
      />

      {currentFile.name}

      <Photo
        width={width}
        height={avatar && width}
        image={currentFile}
        rounded={avatar}
        noIMG_URL
      />

      <label
        className='first_btn click_effect rounded-lg py-[2px] px-2 mt-3'
        htmlFor={inputID}
      >
        Зураг сонгох
      </label>
    </div>
  );
};

export default PhotoUploader;
