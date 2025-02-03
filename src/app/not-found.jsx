import Link from 'next/link';
import { Photo } from '@/ui';

export const metadata = { title: 'Хуудас олдсонгүй' };

const NotFound = () => {
  return (
    <main className='w-full h-screen grid place-content-center'>
      <div className='flex flex-col items-center sm:items-start text-center sm:text-start mx-6 mb-36'>
        <Link
          className='w-fit'
          href='/'
        >
          <Photo
            className='w-32'
            image='/images/logo_black_name.svg'
            noIMG_URL
          />
        </Link>

        <p className='text-red-500 text-2xl font-medium mt-2'>404!</p>
        <p className='text-zinc-500 text-xl'>
          Таны хандсан хуудас байхгүй байна
        </p>
      </div>
    </main>
  );
};

export default NotFound;
