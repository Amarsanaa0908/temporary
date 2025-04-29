'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { FiPlusCircle } from 'react-icons/fi';
import { Photo } from '@/ui';
import {
  CallingPhoneIcon,
  DarkFacebookIcon,
  DarkInstagramIcon,
  DarkLinkedinIcon,
  DarkTwitterIcon,
  LinkIcon,
  LocationIcon,
  OfficeIcon,
  PencilIcon,
} from '@/utils/icons';
import { createUUID, getIfEmpty } from '@/lib/helper';
import { apiList, callGet } from '@/axios/api';
import { useMainContext } from '@/context/MainContext';
import EditCeo from '../../Modals/Settings/Info/EditCeo';

const SavedLocation = dynamic(() => import('../../iMap/SavedLocation'));

const CeoInfo = () => {
  const { userInfo } = useMainContext();

  const [isLoading, setIsLoading] = useState(true);
  const [name, setName] = useState('');
  const [data, setData] = useState();
  const [openEdit, setOpenEdit] = useState(false);

  useEffect(() => {
    callGet(`${apiList.ceo}/info`).then((res) => {
      if (res?.status) {
        setName(`${userInfo?.lastName} ${userInfo?.firstName}`);
        setData(res?.data);
      }

      setIsLoading(false);
    });
  }, [isLoading]);

  const hasLocationChecker = () => {
    if (
      (!data?.latitude ||
        data?.latitude === 'undefined' ||
        data?.latitude === 'null') &&
      (!data?.longitude ||
        data?.longitude === 'undefined' ||
        data?.longitude === 'null')
    ) {
      return false;
    } else {
      return true;
    }
  };

  const renderData = () => {
    if (data) {
      return (
        <ul className='flex flex-col gap-4.5'>
          <li className='flex justify-between'>
            <div className='flex items-center gap-3'>
              <Photo
                className='w-16 h-16'
                image={data?.profile}
                avatar
              />

              <span>
                <b>{getIfEmpty(name)}</b>
                <p>{getIfEmpty(data?.profession)}</p>
              </span>
            </div>

            <button
              className='normal_btn'
              onClick={() => setOpenEdit(true)}
            >
              <PencilIcon />
            </button>
          </li>

          <li className='flex flex-col gap-3'>
            <b>Танилцуулга</b>
            <p>{getIfEmpty(data?.introduction)}</p>
          </li>

          <li className='flex flex-col gap-3 font-medium'>
            <span className='flex flex-col sm:flex-row gap-3 sm:gap-12'>
              <p className='flex items-center gap-2'>
                <span>
                  <CallingPhoneIcon />
                </span>

                {getIfEmpty(data?.phoneNumber)}
              </p>

              {data?.additionalPhone && (
                <p className='flex items-center gap-2'>
                  <span>
                    <CallingPhoneIcon />
                  </span>

                  {data.additionalPhone}
                </p>
              )}
            </span>

            <span className='flex flex-col gap-3'>
              <p className='flex items-center gap-2'>
                <span>
                  <LinkIcon />
                </span>

                {getIfEmpty(data?.webSite, true) ? (
                  <a
                    className='whitespace-nowrap overflow-hidden truncate'
                    href={
                      String(data.webSite).includes('http')
                        ? data.webSite
                        : `https://${data.webSite}`
                    }
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    {data.webSite}
                  </a>
                ) : (
                  getIfEmpty()
                )}
              </p>

              <p className='flex lg:items-center gap-2'>
                <span className='mt-1 lg:mt-0'>
                  <LocationIcon />
                </span>

                {getIfEmpty(data?.address)}
              </p>
            </span>
          </li>

          <li className='flex gap-3'>
            {data?.facebook && (
              <a
                className='hover:opacity-60'
                href={data.facebook}
                target='_blank'
                rel='noopener noreferrer'
              >
                <DarkFacebookIcon size={38} />
              </a>
            )}

            {data?.instagram && (
              <a
                className='hover:opacity-60'
                href={data.instagram}
                target='_blank'
                rel='noopener noreferrer'
              >
                <DarkInstagramIcon size={38} />
              </a>
            )}

            {data?.twitter && (
              <a
                className='hover:opacity-60'
                href={data.twitter}
                target='_blank'
                rel='noopener noreferrer'
              >
                <DarkTwitterIcon size={38} />
              </a>
            )}

            {data?.linkedIn && (
              <a
                className='hover:opacity-60'
                href={data.linkedIn}
                target='_blank'
                rel='noopener noreferrer'
              >
                <DarkLinkedinIcon size={38} />
              </a>
            )}
          </li>

          {data?.images?.length > 0 && (
            <li className='flex flex-col gap-3'>
              <b>Танилцуулга зураг</b>

              <div className='flex flex-wrap gap-2'>
                {data.images.map((image) => (
                  <Photo
                    key={createUUID()}
                    className='w-24 h-24'
                    image={image}
                  />
                ))}
              </div>
            </li>
          )}

          {hasLocationChecker() && (
            <li className='flex flex-col gap-3'>
              <b>Байршил</b>

              <SavedLocation
                initialLat={data.latitude}
                initialLng={data.longitude}
              />
            </li>
          )}
        </ul>
      );
    }

    return (
      <div className='flex flex-col justify-center items-center'>
        <OfficeIcon size={32} />

        <b className='my-4'>Мэдээлэл оруулаагүй байна!</b>
        <p className='text-gray-500'>
          Та ажлын газрын мэдээллээ үнэн зөв бөглөж оруулна уу.
        </p>

        <button
          className='gap-[6px] mt-4'
          onClick={() => setOpenEdit(true)}
        >
          <FiPlusCircle />
          Мэдээлэл оруулах
        </button>
      </div>
    );
  };

  return (
    <>
      <EditCeo
        data={data}
        open={openEdit}
        setOpen={setOpenEdit}
      />

      {isLoading || renderData()}
    </>
  );
};

export default CeoInfo;
