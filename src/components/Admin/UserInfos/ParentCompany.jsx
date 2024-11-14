'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import moment from 'moment';
import { InfoCol, InfoData, InfoLabel, InfoRow, Infos } from '@/ui/Infos';
import { dateFormats } from '@/lib/constants';
import { apiList, callGet } from '@/axios/api';
import Link from 'next/link';
import { getIfEmpty } from '@/lib/helper';

const ParentCompany = ({ userID }) => {
  const router = useRouter();

  const [data, setData] = useState();

  useEffect(() => {
    if (userID) {
      callGet(
        `${apiList.admin}/branch/parent?filters=[["id","=","${userID}"]]`
      ).then((res) => {
        if (res?.items?.length > 0) {
          setData(res?.items[0]);
        }
      });
    }
  }, [userID]);

  const gotoBranch = () => {
    data?.parentId && router.push(`/admin/user/${data.parentId}`);
  };

  return (
    <Infos>
      <InfoRow>
        <InfoCol>
          <InfoLabel label='Нэр' />

          <InfoData>
            <button
              className='text_btn'
              onClick={gotoBranch}
            >
              {getIfEmpty(data?.name)}
            </button>
          </InfoData>
        </InfoCol>
      </InfoRow>

      <InfoRow>
        <InfoCol>
          <InfoLabel label='Салбар болсон огноо' />
          <InfoData data={moment(data?.date).format(dateFormats.WITH_TIME)} />
        </InfoCol>
      </InfoRow>
    </Infos>
  );
};

export default ParentCompany;
