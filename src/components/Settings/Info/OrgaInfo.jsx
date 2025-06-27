'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { PiGlobeLight, PiPlusCircleBold } from 'react-icons/pi';
import { Photo, Tooltip } from '@/ui';
import {
  CallingPhoneIcon,
  DarkFacebookIcon,
  DarkInstagramIcon,
  LinkIcon,
  LocationIcon,
  OfficeIcon,
  PencilIcon,
  VerifyOutline,
} from '@/utils/icons';
import { copyClipboard, createUUID, getIfEmpty } from '@/lib/helper';
import { apiList, callGet } from '@/axios/api';
import EditOrga from '../../Modals/Settings/Info/EditOrga';

// SSR-с зайлсхийхийн тулд dynamic import ашиглана
const SavedLocation = dynamic(() => import('@/components/iMap/SavedLocation'), {
  ssr: false,
});

const DOMAIN = process.env.NEXT_PUBLIC_DOMAIN;

const OrgaInfo = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState();
  const [openEdit, setOpenEdit] = useState(false);

  useEffect(() => {
    callGet(`${apiList.info}/`).then((res) => {
      if (res?.status) {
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
                <b>{getIfEmpty(data?.name)}</b>
                <p>{getIfEmpty(data?.categoryName)}</p>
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

              <p className='flex items-center gap-[6px]'>
                <span>
                  <VerifyOutline />
                </span>

                {getIfEmpty(data?.operatingYears, true)
                  ? `${data.operatingYears} жил`
                  : getIfEmpty()}
              </p>
            </span>

            <p className='flex lg:items-center gap-2'>
              <span className='mt-1 lg:mt-0'>
                <LinkIcon size={22} />
              </span>

              {/* {getIfEmpty(data?.slug, true) ? (
                <Tooltip
                  content='Холбоос хуулах'
                  placement='top'
                >
                  <button
                    className='text_btn'
                    onClick={() =>
                      copyClipboard(
                        `${DOMAIN}/${data.slug}`,
                        'Холбоос байхгүй байна'
                      )
                    }
                  >
                    {data.slug}
                  </button>
                </Tooltip>
              ) : (
                getIfEmpty()
              )} */}

              <Tooltip
                content='Холбоос хуулах'
                placement='top'
              >
                <button
                  className='text_btn'
                  onClick={() =>
                    copyClipboard(
                      'timex.mn/ayukhai-beauty-salon',
                      'Холбоос байхгүй байна'
                    )
                  }
                >
                  ayukhai-beauty-salon
                </button>
              </Tooltip>
            </p>

            <span className='flex flex-col gap-3'>
              <p className='flex items-center gap-2'>
                <span>
                  <PiGlobeLight
                    size={24}
                    color='var(--primary-color)'
                  />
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

          {(data?.fbLink || data?.igLink) && (
            <li className='flex gap-3'>
              {data.fbLink && (
                <a
                  className='hover:opacity-60'
                  href={data.fbLink}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <DarkFacebookIcon size={38} />
                </a>
              )}

              {data.igLink && (
                <a
                  className='hover:opacity-60'
                  href={data.igLink}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <DarkInstagramIcon size={38} />
                </a>
              )}
            </li>
          )}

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
          <PiPlusCircleBold size={18} />
          Мэдээлэл оруулах
        </button>
      </div>
    );
  };

  return (
    <>
      <EditOrga
        data={data}
        open={openEdit}
        setOpen={setOpenEdit}
      />

      {isLoading || renderData()}
    </>
  );
};

export default OrgaInfo;
