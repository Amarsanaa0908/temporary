'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { InfoCol, InfoData, InfoLabel, InfoRow, Infos } from '@/ui/Infos';
import { apiList, callGet } from '@/axios/api';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const Organization = ({ userID }) => {
  const [data, setData] = useState();

  useEffect(() => {
    if (userID) {
      callGet(`${apiList.info}/?id=${userID}`).then((res) => {
        if (res?.status) {
          setData(res.data);
        }
      });
    }
  }, [userID]);

  return (
    <Infos>
      <div>
        <label>Лого:</label>

        <figure className='w-24 h-24 border rounded-md'>
          <Image
            className='w-full h-full object-center rounded-md'
            src={
              data?.profile ? IMG_URL + data.profile : '/images/no-image.png'
            }
            alt='doc'
            width={800}
            height={800}
            priority
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/images/no-image.png';
            }}
          />
        </figure>
      </div>

      <InfoRow>
        <InfoCol>
          <InfoLabel label='Салбарын нэр' />
          <InfoData data={data?.name} />
        </InfoCol>

        <InfoCol>
          <InfoLabel label='Утасны дугаар' />
          <InfoData data={data?.phoneNumber} />
        </InfoCol>
      </InfoRow>

      <InfoRow>
        <InfoCol>
          <InfoLabel label='Үйл ажиллагааны төрөл' />
          <InfoData data={data?.categoryName} />
        </InfoCol>

        <InfoCol>
          <InfoLabel label='Үйл ажиллагааны дэд төрөл' />
          <InfoData data={data?.categorySubName} />
        </InfoCol>
      </InfoRow>

      <InfoRow>
        <InfoCol>
          <InfoLabel label='Ажилласан жил' />
          <InfoData data={data?.operatingYears} />
        </InfoCol>

        <InfoCol>
          <InfoLabel label='Вебсайтын линк' />
          <InfoData data={data?.webSite} />
        </InfoCol>
      </InfoRow>

      <InfoRow className='grid sm:grid-cols-2 gap-[10px] sm:gap-6'>
        <InfoCol>
          <InfoLabel label='Танилцуулга' />
          <InfoData data={data?.introduction} />
        </InfoCol>

        <InfoCol>
          <InfoLabel label='Хот/Аймаг' />
          <InfoData data={data?.aimag} />
        </InfoCol>
      </InfoRow>

      <InfoRow className='grid sm:grid-cols-2 gap-[10px] sm:gap-6'>
        <InfoCol>
          <InfoLabel label='Дүүрэг/Сум' />
          <InfoData data={data?.soumDuureg} />
        </InfoCol>

        <InfoCol>
          <InfoLabel label='Хороо/Баг' />
          <InfoData data={data?.name} />
        </InfoCol>
      </InfoRow>

      <InfoRow className='grid sm:grid-cols-2 gap-[10px] sm:gap-6'>
        <InfoCol>
          <InfoLabel label='Байр, Тоот' />
          <InfoData data={data?.bairToot} />
        </InfoCol>

        <InfoCol>
          <InfoLabel label='Хаягийн нэмэлт мэдээлэл' />
          <InfoData data={data?.detail} />
        </InfoCol>
      </InfoRow>
    </Infos>
  );
};

export default Organization;
