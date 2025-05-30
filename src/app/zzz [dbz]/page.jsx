const Zzz = () => {
  return (
    <div className='min-h-screen flex flex-col justify-center items-center gap-6 bg-purple-50 p-4 sm:p-6'>
      <img
        className='w-28'
        src='/images/logo_black_name.svg'
        alt='logo'
      />

      <div className='sm:w-[600px] flex flex-col items-center gap-4 bg-white shadow-lg rounded-3xl p-4 sm:p-6'>
        <center>
          <img
            className='w-20 mb-1'
            src='/images/book_confirmed.png'
            alt='image'
          />

          <h3>Таны цаг баталгаажлаа</h3>
        </center>

        <ul className='w-full flex flex-col gap-6'>
          <li className='flex flex-col gap-1 border rounded-2xl shadow-md p-4'>
            <div className='flex items-center gap-2 mb-4'>
              <img
                className='w-10 h-10 object-cover rounded-md'
                src='/logos/logo_2.jpg'
                alt='logo'
              />

              <span>
                <b>Garnet's Salon</b>
                <p className='text-sm text-gray-500 leading-none'>7288 7277</p>
              </span>
            </div>

            <div className='flex gap-1'>
              <img
                className='w-4 h-4 mt-[6px]'
                src='/images/location.png'
                alt=''
              />

              <p>
                Улаанбаатар хот, Сүхбаатар дүүрэг, 1-р хороо, Реженси резиденс,
                201 тоот
              </p>
            </div>

            <iframe
              src='https://maps.google.com/maps?q=47.9123329,106.9360381&z=16&output=embed&hl=mn'
              width='100%'
              height='200'
              allowFullScreen=''
              loading='lazy'
              referrerPolicy='no-referrer-when-downgrade'
              title='Google Map'
            ></iframe>
          </li>

          <li className='flex flex-col gap-3 border rounded-2xl shadow-lg p-4 pt-[10px]'>
            <div className='flex justify-between border-b pb-2'>
              <b>Нарантуяа</b>
              <p>Гоо сайхан</p>
            </div>

            <ul className='grid grid-cols-2 bg-gray-100 rounded-lg p-2'>
              <li className='text-center border-r border-r-white'>
                <p>Өдөр</p>
                <b className='text-sm sm:text-base'>2025-05-28</b>
              </li>

              <li className='text-center'>
                <p>Цаг</p>
                <b className='text-sm sm:text-base'>17:15 ~ 18:15</b>
              </li>
            </ul>

            <div className='border rounded-lg p-2'>
              <b className='text-sm'>Анхаарах зүйл:</b>
              <p>
                Adipisicing dolor non non deserunt et tempor ullamco voluptate
                ipsum consectetur eiusmod proident.
              </p>
            </div>
          </li>

          <li className='flex flex-col gap-2 border rounded-2xl shadow-lg p-4'>
            <ol className='flex justify-between border-b pb-2'>
              <p className='text-sm font-medium'>Нийт</p>
              <p>100'000₮</p>
            </ol>

            <ol className='flex justify-between border-b pb-2'>
              <p className='text-sm font-medium'>Урьдчилгаа</p>
              <p>10'000₮</p>
            </ol>

            <ol className='flex justify-between text-primary'>
              <b>Төлөх</b>
              <b>90'000₮</b>
            </ol>
          </li>
        </ul>

        <a
          className='select-none w-full bg-primary hover:bg-white text-white text-center border hover:border-primary rounded-lg py-[6px] mt-2 hover:cursor-pointer active:scale-90 transition-transform duration-200 ease-out'
          href='#'
          target='_blank'
          rel='noopener noreferrer'
        >
          Дэлгэрэнгүй харах
        </a>

        <div className='flex flex-col items-center'>
          <b className='text-primary'>Таньд баярлаллаа</b>
          <p className='text-gray-500 text-sm'>
            Энэ мэйлд хариу өгөх шаардлагагүй
          </p>
        </div>
      </div>

      <p className='text-zinc-600 text-sm mb-4 md:mb-0'>
        &copy;{1900 + new Date().getYear()} Timex from Digital Finex
      </p>
    </div>
  );
};

export default Zzz;
