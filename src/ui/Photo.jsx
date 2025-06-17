'use client';

import { useEffect, useState } from 'react';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const Photo = ({
  className = '',
  image,
  fit = 'cover',
  avatar = false,
  defaultImage = '/images/no_image.png',
  rounded = false,
  noIMG_URL = false,
}) => {
  const default_img = avatar ? '/images/default_avatar.svg' : defaultImage;

  const [photo, setPhoto] = useState(default_img);

  useEffect(() => {
    if (image) {
      setPhoto(noIMG_URL ? image : `${IMG_URL}${image}`);
    } else {
      setPhoto(default_img);
    }
  }, [image, noIMG_URL]);

  return (
    <figure
      className={[
        className,
        'overflow-hidden',
        avatar || rounded ? 'rounded-full' : 'rounded-md',
      ].join(' ')}
    >
      <img
        key={photo} // Зургийн эх үүсвэр солигдоход дахин render хийнэ
        className={[
          'w-full h-full',
          fit === 'cover' ? 'object-cover' : '',
          fit === 'contain' ? 'object-contain' : '',
        ].join(' ')}
        src={photo}
        alt='photo'
        onError={() => setPhoto(default_img)}
      />
    </figure>
  );
};

export default Photo;
