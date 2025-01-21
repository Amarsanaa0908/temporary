'use client';

import { useLayoutEffect, useState } from 'react';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const Photo = ({
  className = '',
  image,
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
      <img
        className={[
          'w-full h-full object-cover',
          avatar || rounded ? 'rounded-full' : 'rounded-md',
        ].join(' ')}
        src={photo}
        alt='photo'
        onError={() => setPhoto(default_img)}
      />
    </figure>
  );
};

export default Photo;
