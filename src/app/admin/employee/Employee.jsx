'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Modal from 'react-minimal-modal';
import { v4 as uuid } from 'uuid';
import { InfoCol, InfoData, InfoLabel, InfoRow, Infos } from '@/ui/Infos';
import { Table } from '@/ui';
import { employeeC } from '@/lib/TableColumns/Admin/employeeC';
import { getIfEmpty } from '@/lib/helper';
import { apiList, callGet } from '@/axios/api';
import AdminLayout from '@/layouts/AdminLayout';
import Box from '@/utils/Box';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const Employee = ({ title }) => {
  const [openInfo, setOpenInfo] = useState(false);
  const [id, setID] = useState('');
  const [info, setInfo] = useState({});

  useEffect(() => {
    if (id && openInfo) {
      callGet(`${apiList.admin}/user/info?id=${id}`).then((res) => {
        if (res?.status) {
          setInfo(res.data);
        }
      });
    } else {
      setInfo({});
    }
  }, [id, openInfo]);

  const shownInfoHandler = (id) => {
    setID(id);
    setOpenInfo(true);
  };

  const closeInfoHandler = () => {
    setID('');
    setOpenInfo(false);
  };

  return (
    <AdminLayout>
      <Modal
        className='overflow-auto !max-w-fit'
        title='Ажилтаны мэдээлэл'
        open={openInfo}
        onClose={closeInfoHandler}
      >
        <div className='flex flex-col gap-4 pb-4 sm:pb-0'>
          {info?.images?.length > 0 && (
            <div className='flex flex-col gap-1'>
              <b className='font-medium'>Иргэний үнэмлэхийн зураг:</b>

              <span className='flex flex-col gap-2 sm:grid grid-cols-2 sm:gap-4'>
                {info.images.map((image) => (
                  <figure
                    key={uuid()}
                    className='sm:w-auto sm:h-[240px]'
                  >
                    <Image
                      className='w-full h-full object-cover'
                      src={image ? IMG_URL + '/' + image : ''}
                      alt='image'
                      width={1000}
                      height={1000}
                      priority
                    />
                  </figure>
                ))}
              </span>
            </div>
          )}

          <Infos>
            <figure className='w-[48px] h-[48px]'>
              <Image
                className='w-full h-full object-cover rounded-full'
                src={info?.image ? IMG_URL + info.image : '/default_avatar.svg'}
                alt='Avatar'
                width={100}
                height={100}
                priority
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/default_avatar.svg';
                }}
              />
            </figure>

            <InfoRow>
              <InfoCol>
                <InfoLabel label='Овог' />
                <InfoData data={info?.lastname} />
              </InfoCol>

              <InfoCol>
                <InfoLabel label='Нэр' />
                <InfoData data={info?.firstname} />
              </InfoCol>
            </InfoRow>

            <InfoRow>
              <InfoCol>
                <InfoLabel label='Регистрийн дугаар' />
                <InfoData data={info?.registerNo} />
              </InfoCol>

              <InfoCol>
                <InfoLabel label='Мэргэжил' />
                <InfoData data={info?.profession} />
              </InfoCol>
            </InfoRow>

            <InfoRow>
              <InfoCol>
                <InfoLabel label='Туршлага' />
                <InfoData>
                  {info?.experience
                    ? `${info.experience} жил`
                    : getIfEmpty(info.experience)}
                </InfoData>
              </InfoCol>
            </InfoRow>

            <InfoRow>
              <InfoCol>
                <InfoLabel label='Facebook линк' />
                <InfoData data={info?.facebookLink} />
              </InfoCol>

              <InfoCol>
                <InfoLabel label='Instagram' />
                <InfoData data={info?.instagram} />
              </InfoCol>
            </InfoRow>
          </Infos>
        </div>
      </Modal>

      <Box
        title={title}
        noDivider
      >
        <Table
          api='/admin/employee'
          columns={employeeC}
          rowOnClick={(data) => shownInfoHandler(data.id)}
        />
      </Box>
    </AdminLayout>
  );
};

export default Employee;
