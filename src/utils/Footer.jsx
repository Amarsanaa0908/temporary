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
      className='bg-white shadow-footer px-8 xl:px-[120px] pt-8'
    >
      <ul
        className={[
          'flex flex-col gap-6 text-sm',
          tablet_stl,
          desktop_stl,
        ].join(' ')}
      >
        <li className='flex flex-col gap-1 md:gap-4 lg:gap-6 text-sm'>
          <figure className='w-fit'>
            <Photo
              className='w-32'
              image='/images/logo_black_name.svg'
              noIMG_URL
            />
          </figure>

          <p className='text-primary text-nowrap'>Цаг захиалгын платформ</p>
        </li>

        <li>
          <b>Холбоосууд</b>

          <ul className='flex flex-col gap-1 text-nowrap mt-2'>
            <li>
              <Link href='/introduction'>Системийн танилцуулга</Link>
            </li>
            <li>
              <a
                href='https://www.youtube.com/@timex.mn-Booking'
                target='_blank'
                rel='noopener noreferrer'
              >
                Заавар
              </a>
            </li>
            <li>
              <Link href='/terms'>Үйлчилгээний нөхцөл</Link>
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
              width={600}
              height={600}
              priority
            />

            <div className='flex flex-col justify-between'>
              <a
                href='https://play.google.com/store/apps/details?id=mn.timex.timex'
                target='_blank'
                rel='noopener noreferrer'
              >
                <Image
                  className='w-[148px] h-[36px] lg:w-[320px] xl:w-[148px] object-contain'
                  src='/images/store_google.svg'
                  alt='Logo'
                  width={500}
                  height={500}
                  priority
                />
              </a>

              <a
                href='https://apps.apple.com/mn/app/timex-mn/id6470434425'
                target='_blank'
                rel='noopener noreferrer'
              >
                <Image
                  className='w-[148px] h-[36px] lg:w-[320px] xl:w-[148px] object-contain'
                  src='/images/store_apple.svg'
                  alt='Logo'
                  width={500}
                  height={500}
                  priority
                />
              </a>
            </div>
          </div>
        </li>
      </ul>

      <div className='flex flex-col md:flex-row justify-between items-center border-t mt-4.5 py-4.5'>
        <p className='text-zinc-600 text-sm mb-4 md:mb-0'>
          &copy; {1900 + new Date().getYear()} Timex from Digital Finex
        </p>

        <div className='flex flex-col md:flex-row items-center gap-1 md:gap-2'>
          <p className='text-zinc-600 text-sm'>Биднийг дагаарай</p>

          <div className='flex gap-4 md:gap-2'>
            <a
              className='w-[34px] h-[34px] grid place-content-center bg-[#1877F2] text-white rounded-full hover:text-white hover:opacity-80'
              href='https://www.facebook.com/timex.mn'
              target='_blank'
              rel='noopener noreferrer'
            >
              <SiFacebook size={20} />
            </a>

            <a
              className='w-[34px] h-[34px] grid place-content-center text-white rounded-full hover:text-white hover:opacity-80'
              style={{
                background:
                  'radial-gradient(92.18% 99.11% at 26.56% 107.7%,#fd5 0%,#fd5 10%,#ff543e 50%,#c837ab 100%),#fff',
              }}
              href='https://www.instagram.com/timex.platform'
              target='_blank'
              rel='noopener noreferrer'
            >
              <SiInstagram
                className='mt-[2px]'
                size={20}
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
