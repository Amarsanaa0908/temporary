'use client';

import { useLayoutEffect, useState } from 'react';
import Image from 'next/image';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const Photo = ({
  className = '',
  image,
  fit = 'cover',
  avatar = false,
  defaultImage = avatar ? '/images/default_avatar.svg' : '/images/no_image.png',
  rounded = false,
  noIMG_URL = false,
}) => {
  let default_img = defaultImage;

  if (noIMG_URL) {
    default_img = image;
  }

  const [photo, setPhoto] = useState(default_img);

  useLayoutEffect(() => {
    if (image) {
      if (noIMG_URL) {
        setPhoto(image);
      } else {
        setPhoto(IMG_URL + image);
      }
    } else {
      setPhoto(default_img);
    }
  }, [image, noIMG_URL, IMG_URL, default_img]);

  return (
    <figure className={className}>
      <Image
        className={[
          'w-full h-full ',
          fit === 'cover' ? 'object-cover' : '',
          fit === 'contain' ? 'object-contain' : '',
          avatar || rounded ? 'rounded-full' : 'rounded-md',
        ].join(' ')}
        src={photo}
        width={800}
        height={800}
        alt='photo'
        onError={() => setPhoto(default_img)}
      />
    </figure>
  );
};

export default Photo;
