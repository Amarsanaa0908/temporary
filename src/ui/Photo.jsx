import Image from 'next/image';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const Photo = ({
  width,
  height,
  image,
  defaultImage = '/images/no_image.png',
  rounded = false,
  noIMG_URL = false,
}) => {
  const _image = image ? `${noIMG_URL ? '' : IMG_URL}${image}` : defaultImage;

  return (
    <figure style={{ width: width, height: height }}>
      <Image
        className={[
          'w-full h-full object-cover',
          rounded ? 'rounded-full' : 'rounded',
        ].join(' ')}
        src={_image}
        alt='photo'
        width={800}
        height={800}
        priority
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = defaultImage;
        }}
      />
    </figure>
  );
};

export default Photo;
