import Link from 'next/link';
import Image from 'next/image';
import { SiFacebook, SiInstagram } from 'react-icons/si';
import { CallingPhoneIcon, LocationIcon, MailIcon } from './icons';
import { Photo } from '@/ui';

const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE;

const tablet_stl = 'md:grid md:grid-cols-2 md:gap-x-12 md:gap-y-6';
const desktop_stl = 'lg:flex lg:flex-row lg:justify-between lg:gap-12';

const Footer = () => {
  return (
    <footer
      style={{ gridArea: 'footer' }}
      className='bg-white shadow-footer px-8 xl:px-[120px] py-8'
    >
      <ul
        className={[
          'flex flex-col gap-6 text-sm',
          tablet_stl,
          desktop_stl,
        ].join(' ')}
      >
        <li className='flex flex-col gap-1 md:gap-4 lg:gap-6 text-sm'>
          <span className='flex items-center gap-[6px]'>
            <Photo
              className='w-10 h-10'
              image='/images/logo.svg'
              noIMG_URL
            />

            <b className='text-2xl'>timex</b>
          </span>

          <p className='text-primary text-nowrap'>Цаг захиалгын платформ</p>
        </li>

        <li>
          <b>Холбоосууд</b>

          <ul className='flex flex-col gap-1 text-nowrap mt-2'>
            <li>
              <Link href='/about'>Системийн танилцуулга</Link>
            </li>
            <li>
              <Link href='#'>Заавар</Link>
            </li>
            <li>
              <Link href='/terms'>Үйчилгээний нөхцөл</Link>
            </li>
            <li>
              <Link href='/privacy'>Нууцлалын бодлого</Link>
            </li>
          </ul>
        </li>

        <li>
          <b>Холбоо барих</b>

          <ul className='flex flex-col gap-2 mt-2'>
            <li className='flex items-start gap-2'>
              <span className='mt-1'>
                <LocationIcon size={20} />
              </span>

              <p>
                Улаанбаатар хот, Сүхбаатар дүүрэг, 1-р хороо, Реженси резиденс,
                201 тоот
              </p>
            </li>

            <li className='flex items-center gap-2'>
              <span className='mr-[2px]'>
                <CallingPhoneIcon />
              </span>

              <p>{CONTACT_PHONE}</p>
            </li>

            <li className='flex items-center gap-2'>
              <span>
                <MailIcon
                  size={20}
                  color='var(--primary-color)'
                />
              </span>

              <p>Харилцагчийн туслах: support@timex.mn</p>
            </li>

            <li className='flex items-center gap-2'>
              <span>
                <MailIcon
                  size={20}
                  color='var(--primary-color)'
                />
              </span>

              <p>Борлуулалт: sales@timex.mn</p>
            </li>
          </ul>
        </li>

        <li>
          <b>Апп татах</b>

          <div className='flex gap-6 mt-2'>
            <Image
              className='w-[100px] h-[100px] object-contain'
              src='/images/app_qr_code.png'
              alt='Logo'
              width={1000}
              height={1000}
              priority
            />

            <div className='flex flex-col justify-between'>
              <Link
                href='https://play.google.com/store/apps/details?id=mn.timex.timex'
                target='_blank'
              >
                <Image
                  className='w-[148px] h-[36px] lg:w-[320px] xl:w-[148px] object-contain'
                  src='/images/store_google.png'
                  alt='Logo'
                  width={500}
                  height={500}
                  priority
                />
              </Link>

              <Link
                href='https://apps.apple.com/mn/app/timex-mn/id6470434425'
                target='_blank'
              >
                <Image
                  className='w-[148px] h-[36px] lg:w-[320px] xl:w-[148px] object-contain'
                  src='/images/store_apple.png'
                  alt='Logo'
                  width={500}
                  height={500}
                  priority
                />
              </Link>
            </div>
          </div>
        </li>
      </ul>

      <hr className='my-6' />

      <div className='flex flex-col md:flex-row justify-between items-center'>
        <p className='text-center mb-4 md:mb-0'>
          &copy; Copyright {1900 + new Date().getYear()}
        </p>

        <div className='flex flex-col md:flex-row items-center gap-2'>
          <p>Биднийг дагаарай</p>

          <div className='flex flex-col md:flex-row gap-4 md:gap-2'>
            <Link
              className='w-[34px] h-[34px] grid place-content-center bg-[#1877F2] text-white rounded-full hover:text-white hover:opacity-80'
              href='https://www.facebook.com/timex.mn'
              target='_blank'
            >
              <SiFacebook size={20} />
            </Link>

            <Link
              className='w-[34px] h-[34px] grid place-content-center text-white rounded-full hover:text-white hover:opacity-80'
              style={{
                background:
                  'radial-gradient(92.18% 99.11% at 26.56% 107.7%,#fd5 0%,#fd5 10%,#ff543e 50%,#c837ab 100%),#fff',
              }}
              href='https://www.instagram.com/timex.mn'
              target='_blank'
            >
              <SiInstagram
                className='mt-[2px]'
                size={20}
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
