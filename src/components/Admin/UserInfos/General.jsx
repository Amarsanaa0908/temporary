'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import moment from 'moment';
import Modal from 'react-minimal-modal';
import { v4 as uuid } from 'uuid';
import { Switch } from '@/ui';
import { InfoCol, InfoData, InfoLabel, InfoRow, Infos } from '@/ui/Infos';
import { dateFormats } from '@/lib/constants';
import { useMainContext } from '@/context/MainContext';
import { apiList, callGet, callPatch } from '@/axios/api';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const General = ({ userID, setUserType }) => {
  const { setReload } = useMainContext();

  const [data, setData] = useState();
  const [isChecked, setIsChecked] = useState(false);
  const [openReason, setOpenReason] = useState(false);
  const [reason, setReason] = useState('');

  useEffect(() => {
    if (userID) {
      callGet(`${apiList.admin}/user?filters=[["id","=","${userID}"]]`).then(
        (res) => {
          if (res?.items?.length > 0) {
            setData(res.items[0]);
            setIsChecked(res.items[0].statusCode === 'STATUS_NORMAL');

            setUserType(res?.items[0].typeCode);
          }
        }
      );
    }
  }, [userID]);

  let status = '';

  switch (isChecked) {
    case true:
      status = '1';
      break;
    case false:
      status = '0';
      break;
  }

  const switchOnChange = (checked) => {
    if (data) {
      if (checked) {
        setReload(true);

        const DATA = { userId: data.id, status, reason };

        callPatch(`${apiList.admin}/user/status`, DATA).then((res) => {
          if (res?.status) {
            setIsChecked(true);
          }
        });

        setReload(false);
      } else {
        setOpenReason(true);
      }
    }
  };

  const sendReason = () => {
    if (data && isChecked) {
      setReload(true);

      const DATA = { userId: data.id, status, reason };

      callPatch(`${apiList.admin}/user/status`, DATA).then((res) => {
        if (res?.status) {
          setIsChecked(false);
          setOpenReason(false);
        }
      });

      setReload(false);
    }
  };

  return (
    <>
      <Modal
        title='Татгалзсан шалтгаанаа бичнэ үү'
        hideIcon
        open={openReason}
      >
        <textarea
          className='w-full'
          placeholder='Бичих...'
          rows={4}
          onChange={(e) => setReason(e.target.value)}
        />

        <div className='flex justify-center gap-4.5 mt-3'>
          <button
            className='normal_btn'
            onClick={() => setOpenReason(false)}
          >
            Болих
          </button>

          <button onClick={sendReason}>Илгээх</button>
        </div>
      </Modal>

      <Infos>
        <InfoRow>
          {data?.lastName && (
            <InfoCol>
              <InfoLabel label='Овог' />
              <InfoData data={data.lastName} />
            </InfoCol>
          )}

          <InfoCol>
            <InfoLabel label='Нэр' />
            <InfoData data={data?.name} />
          </InfoCol>
        </InfoRow>

        <InfoRow>
          <InfoCol>
            <InfoLabel label='Утасны дугаар' />
            <InfoData data={data?.username} />
          </InfoCol>

          <InfoCol>
            <InfoLabel label='Регистрийн дугаар' />
            <InfoData data={data?.registerNo} />
          </InfoCol>
        </InfoRow>

        <InfoRow>
          <InfoCol>
            <InfoLabel label='Банкны данс' />
            <InfoData data={data?.accountNumber} />
          </InfoCol>

          <InfoCol>
            <InfoLabel label='Бүртгүүлсэн огноо' />
            <InfoData
              data={moment(data?.createdAt).format(dateFormats.WITH_TIME)}
            />
          </InfoCol>
        </InfoRow>

        <div className='flex flex-col gap-1 mt-4'>
          <label>Үйлчилгээний эрх:</label>

          <span className='flex items-center gap-2'>
            <Switch
              checked={isChecked}
              onChange={switchOnChange}
            />

            {isChecked ? 'Идэвхтэй' : 'Идэвхгүй'}
          </span>
        </div>

        {data?.images.length > 0 && (
          <div className='flex flex-col gap-1 mt-4'>
            <label>Бичиг баримт:</label>

            <div className='grid sm:grid-cols-2 xl:grid-cols-[400px_400px] gap-4.5 sm:gap-8'>
              {data.images.map((image) => (
                <figure key={uuid()}>
                  <Image
                    className='w-full h-full object-center'
                    src={image ? IMG_URL + image : '/identity_card_front.svg'}
                    alt='doc'
                    width={800}
                    height={800}
                    priority
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/identity_card_front.svg';
                    }}
                  />
                </figure>
              ))}
            </div>
          </div>
        )}
      </Infos>
    </>
  );
};

export default General;
