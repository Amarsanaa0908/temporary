'use client';

import { useEffect, useState } from 'react';
import { getIfEmpty } from '@/lib/helper';
import { Modal, Photo } from '@/ui';
import { InfoCol, InfoData, InfoLabel, InfoRow, Infos } from '@/ui/Infos';
import { apiList, callGet } from '@/axios/api';

const Info = ({ data, open, setOpen }) => {
  const [info, setInfo] = useState();

  useEffect(() => {
    if (open && data?.id) {
      callGet(`${apiList.employee}/info?id=${data.id}`).then((res) => {
        if (res?.status) {
          setInfo(res.data);
        }
      });
    }
  }, [open, data]);

  const closeHandler = () => {
    setInfo();
    setOpen(false);
  };

  return (
    <Modal
      title='Ажилтны мэдээлэл'
      width={600}
      open={open}
      titleLeft
      onClose={closeHandler}
    >
      <Infos>
        <Photo
          className='w-14 h-14'
          image={info?.image}
          avatar
        />

        <InfoRow>
          <InfoCol>
            <InfoLabel label='Овог' />
            <InfoData data={getIfEmpty(info?.lastname)} />
          </InfoCol>

          <InfoCol>
            <InfoLabel label='Нэр' />
            <InfoData data={getIfEmpty(info?.firstname)} />
          </InfoCol>
        </InfoRow>

        <InfoRow>
          <InfoCol>
            <InfoLabel label='Хэрэглэгчийн нэр' />
            <InfoData data={getIfEmpty(info?.nickname)} />
          </InfoCol>

          <InfoCol>
            <InfoLabel label='Регистрийн дугаар' />
            <InfoData data={getIfEmpty(info?.registerNo)} />
          </InfoCol>
        </InfoRow>

        <InfoRow>
          <InfoCol>
            <InfoLabel label='Ажилтнаар бүртгэсэн хугацаа' />
            <InfoData data={''} />
          </InfoCol>

          <InfoCol>
            <InfoLabel label='Туршлага' />
            <InfoData
              data={info?.experience ? `${info.experience} жил` : getIfEmpty()}
            />
          </InfoCol>
        </InfoRow>

        <InfoRow>
          <InfoCol>
            <InfoLabel label='Мэргэжил' />
            <InfoData data={getIfEmpty(info?.profession)} />
          </InfoCol>
        </InfoRow>

        <InfoRow>
          <InfoCol>
            <InfoLabel label='Facebook линк' />
            <InfoData data={getIfEmpty(info?.facebookLink)} />
          </InfoCol>

          <InfoCol>
            <InfoLabel label='Instagram' />
            <InfoData data={getIfEmpty(info?.instagram)} />
          </InfoCol>
        </InfoRow>
      </Infos>
    </Modal>
  );
};
export default Info;
