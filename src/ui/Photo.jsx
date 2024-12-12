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
      console.log('first');

      if (noIMG_URL) {
        console.log('second 1');
        setPhoto(image);
      } else {
        console.log('second 2');
        setPhoto(IMG_URL + image);
      }
    } else {
      console.log('third');

      setPhoto(defaultImage);
    }

    console.log('BOOM');
  }, [image, noIMG_URL, IMG_URL, defaultImage]);

  return (
    <figure className={className}>
      <Image
        className={[
          'w-full h-full object-cover',
          avatar || rounded ? 'rounded-full' : 'rounded',
        ].join(' ')}
        // src={photo}
        src='https://testapi.timex.mn/uploads/id/PTgcmuifRcodRoEhWpPR.png'
        alt='photo'
        width={480}
        height={480}
        priority
        onError={() => setPhoto(defaultImage)}
        // onError={(e) => {
        //   e.target.onerror = null;
        //   e.target.src = defaultImage;
        // }}
      />
    </figure>
  );
};

export default Photo;
