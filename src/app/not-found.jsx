import Link from 'next/link';
import { Photo } from '@/ui';

export const metadata = { title: 'Хуудас олдсонгүй' };

const NotFound = () => {
  return (
    <main className='grid place-content-center text-center sm:text-start px-6 mt-36'>
      <Link
        className='w-fit'
        href='/'
      >
        <Photo
          className='h-10'
          image='/images/logo_black_name.svg'
          noIMG_URL
        />
      </Link>

      <p className='text-red-500 text-2xl font-medium mt-2'>404!</p>
      <p className='text-zinc-500 text-xl'>Таны хандсан хуудас байхгүй байна</p>
    </main>
  );
};

export default NotFound;
