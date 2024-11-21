'use client';

import { useEffect, useState } from 'react';
import { FiPlusCircle } from 'react-icons/fi';
import dynamic from 'next/dynamic';
import { v4 as uuid } from 'uuid';
import { useMainContext } from '@/context/MainContext';
import { Photo } from '@/ui';
import {
  CallingPhoneIcon,
  LinkIcon,
  LocationIcon,
  OfficeIcon,
  PencilIcon,
  VerifyOutline,
} from '@/utils/icons';
import { getIfEmpty } from '@/lib/helper';
import { apiList, callGet } from '@/axios/api';
import EditOrgaInfo from '../Modals/Settings/EditOrgaInfo';

const SavedLocation = dynamic(() => import('../iMap/SavedLocation'));

const OrgaInfo = () => {
  const { reload } = useMainContext();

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
  }, [reload]);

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

  return (
    isLoading || (
      <>
        <EditOrgaInfo
          data={data}
          open={openEdit}
          setOpen={setOpenEdit}
        />

        {data ? (
          <ul className='flex flex-col gap-4.5'>
            <li className='flex justify-between'>
              <div className='flex items-center gap-3'>
                <Photo
                  width={68}
                  height={68}
                  image={data?.profile}
                  rounded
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

            <li className='flex flex-col sm:flex-row gap-3 sm:gap-12'>
              <span className='flex flex-col gap-3'>
                <p className='flex gap-2 font-medium'>
                  <span>
                    <VerifyOutline />
                  </span>

                  {getIfEmpty(data?.operatingYears, true)
                    ? `${data.operatingYears} жил`
                    : getIfEmpty()}
                </p>

                <p className='flex gap-2 font-medium'>
                  <span>
                    <CallingPhoneIcon />
                  </span>

                  {getIfEmpty(data?.phoneNumber)}
                </p>
              </span>

              <span className='flex flex-col gap-3'>
                <p className='flex gap-2 font-medium'>
                  <span>
                    <LinkIcon />
                  </span>

                  {getIfEmpty(data?.webSite, true) ? (
                    <a
                      href={data.webSite}
                      target='_blank'
                    >
                      {data.webSite}
                    </a>
                  ) : (
                    getIfEmpty()
                  )}
                </p>

                <p className='flex gap-2 font-medium'>
                  <span className='mt-1 sm:mt-0'>
                    <LocationIcon />
                  </span>

                  {getIfEmpty(data?.address)}
                </p>
              </span>
            </li>

            {data?.images?.length > 0 && (
              <li className='flex flex-col gap-3'>
                <b>Танилцуулга зураг</b>

                <div className='flex flex-wrap gap-2'>
                  {data.images.map((image) => (
                    <Photo
                      key={uuid()}
                      width={98}
                      height={98}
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
        ) : (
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
        )}
      </>
    )
  );
};

export default OrgaInfo;
