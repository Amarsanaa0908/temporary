'use client';

import { useLayoutEffect, useState } from 'react';
import Image from 'next/image';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const Photo = ({
  className = '',
  image,
  avatar = false,
  defaultImage = avatar ? '/images/default_avatar.svg' : '/images/no_image.png',
  rounded = false,
  noIMG_URL = false,
}) => {
  const [photo, setPhoto] = useState(defaultImage);

  useLayoutEffect(() => {
    if (image) {
      if (noIMG_URL) {
        setPhoto(image);
      } else {
        setPhoto(IMG_URL + image);
      }
    } else {
      setPhoto(defaultImage);
    }
  }, [image, noIMG_URL, IMG_URL, defaultImage]);

  return (
    <div className={['relative', className].join(' ')}>
      <Image
        className={[
          'w-full h-full object-cover',
          avatar || rounded ? 'rounded-full' : 'rounded',
        ].join(' ')}
        src={photo}
        alt='photo'
        fill
        sizes='100wv'
        onError={() => setPhoto(defaultImage)}
      />
    </div>
  );
};

export default Photo;
