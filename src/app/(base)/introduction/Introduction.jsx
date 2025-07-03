import BaseLayout from '@/layouts/BaseLayout';
import { Photo } from '@/ui';

const Introduction = () => {
  return (
    <BaseLayout shownBackground>
      <div className='flex flex-col justify-center gap-16 px-10 lg:px-[120px] py-12 lg:py-24'>
        <ul className='flex flex-col gap-8 sm:gap-16 2xl:text-lg'>
          <li className='flex flex-col sm:flex-row items-center gap-4 sm:gap-8 border-b border-b-zinc-400/20 pb-6 sm:border-none sm:pb-0'>
            <span className='flex-[5] border shadow-xl rounded-3xl overflow-hidden'>
              <Photo
                image='/images/about_1.png'
                noIMG_URL
              />
            </span>

            <span className='flex-[4]'>
              <b className='lg:text-lg'>Хяналтын самбар</b>

              <p className='text-justify lg:mt-2'>
                Байгууллагын захиалга, хэрэглэгчид, үйлчилгээнүүд болон орлогын
                нэгдсэн статистик мэдээллийг нэг дор харах боломжтой.
              </p>
            </span>
          </li>

          <li className='flex flex-col-reverse sm:flex-row items-center gap-4 sm:gap-8 border-b border-b-zinc-400/20 pb-6 sm:border-none sm:pb-0'>
            <span className='flex-[4]'>
              <div className='w-fit ml-auto'>
                <b className='lg:text-lg'>Захиалгын дэлгэц</b>

                <p className='text-justify lg:mt-2'>
                  Бүх захиалгыг нарийвчлан хянах, ангилан шүүх, засварлах замаар
                  захиалгаа үр дүнтэй удирдах боломжтой.
                </p>
              </div>
            </span>

            <span className='flex-[5] border shadow-xl rounded-3xl overflow-hidden'>
              <Photo
                image='/images/about_2.png'
                noIMG_URL
              />
            </span>
          </li>

          <li className='flex flex-col sm:flex-row items-center gap-4 sm:gap-8 border-b border-b-zinc-400/20 pb-6 sm:border-none sm:pb-0'>
            <span className='flex-[5] border shadow-xl rounded-3xl overflow-hidden'>
              <Photo
                image='/images/about_3.png'
                noIMG_URL
              />
            </span>

            <span className='flex-[4]'>
              <b className='lg:text-lg'>Байгууллагын тохиргоо</b>

              <p className='text-justify lg:mt-2'>
                Байгууллагын мэдээлэл, үзүүлж буй үйлчилгээ, ажилтан болон
                цагийн хуваарь, цаг захиалгатай холбоотой мэдээллийг нэмэх,
                засах боломжтой.
              </p>
            </span>
          </li>

          <li className='flex flex-col-reverse sm:flex-row items-center gap-4 sm:gap-8'>
            <span className='flex-[4]'>
              <div className='w-fit ml-auto'>
                <b className='lg:text-lg'>Тайлан</b>

                <p className='text-justify lg:mt-2'>
                  Та захиалгын, орлогын, гүйлгээний болон топ тайлангуудаа шүүж
                  харах мөн Excel файл хэлбэрээр татаж авах боломжтой.
                </p>
              </div>
            </span>

            <span className='flex-[5] border shadow-xl rounded-3xl overflow-hidden'>
              <Photo
                image='/images/about_4.png'
                noIMG_URL
              />
            </span>
          </li>
        </ul>

        <div className='flex flex-col xl:flex-row xl:justify-between gap-8'>
          <div>
            <h1 className='!text-primary mb-1'>Timex.mn - Цагаа ухаалгаар</h1>

            <p className='text-justify'>
              <b>Timex.mn</b> бол хувь хүн болон байгууллагуудад зориулсан цаг
              захиалгын ухаалаг платформ юм. Бид хэрэглэгчдийн үнэ цэнэтэй
              цагийг хэмнэж, үйлчилгээний чанарыг шинэ түвшинд хүргэх
              зорилготойгоор үйл ажиллагаагаа явуулж байна. Энэхүү технологид
              суурилсан платформ нь цаг товлолыг хурдан, хялбар, үр дүнтэй хийх
              боломжийг олгодог бөгөөд байгууллагууд болон хэрэглэгчдийн
              хэрэгцээнд бүрэн нийцдэгээрээ онцлогтой.
            </p>
          </div>

          <ul className='min-w-fit list-disc flex flex-col justify-center gap-1 pl-8'>
            <li>Хэрэглэхэд хялбар интерфейс</li>
            <li>Хувь хүн болон байгууллагад зориулсан уян хатан шийдлүүд</li>
            <li>Цаг захиалгын автомат систем</li>
            <li>Цагийн удирдлагыг оновчтой болгох ухаалаг шийдэл</li>
          </ul>
        </div>
      </div>
    </BaseLayout>
  );
};

export default Introduction;
