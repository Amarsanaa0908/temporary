'use client';

import { useState } from 'react';
import { SlDocs } from 'react-icons/sl';
import { v4 as uuid } from 'uuid';
import moment from 'moment';
import { getIfEmpty } from '@/lib/helper';
import { dateFormats } from '@/lib/constants';
import { verifyC } from '@/lib/TableColumns/Admin/User/verifyC';
import { Modal, Photo, Table } from '@/ui';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import { apiList, callPost } from '@/axios/api';

const Verify = ({ title }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [openDoc, setOpenDoc] = useState(false);
  const [docs, setDocs] = useState([]);
  const [isReject, setIsReject] = useState(false);
  const [reason, setReason] = useState('');

  const checkFilesOnClick = (type) => {
    setIsLoading(true);

    let accepted = '';

    switch (type) {
      case 'approve':
        accepted = '1';
        break;
      case 'reject':
        accepted = '0';
        break;
    }

    const DATA = { id: docs.id, accepted, reason };

    callPost(`${apiList.admin}/file/check`, DATA).then((res) => {
      if (res?.status) {
        setIsLoading(false);
        setOpenDoc(false);
      }
    });
  };

  const onCloseHandler = () => {
    setOpenDoc(false);
    setIsReject(false);
    setReason('');
  };

  const actionsHandler = (_, data) => {
    setOpenDoc(true);
    setDocs(data);
  };

  return (
    <AdminLayout>
      <Modal
        title='Бичиг баримт'
        okText={isReject ? 'Илгээх' : 'Баталгаажуулах'}
        cancelText={isReject || 'Татгалзах'}
        open={openDoc}
        widthFit
        scrolling
        onOK={() => checkFilesOnClick(isReject ? 'reject' : 'approve')}
        onCancel={() => setIsReject(!isReject)}
        onClose={onCloseHandler}
      >
        <div className='flex flex-col gap-4'>
          <ul>
            <li className='grid grid-cols-2 gap-2'>
              {docs?.lastName && (
                <span>
                  <b className='font-medium'>Овог: </b>
                  <span>{docs.lastName}</span>
                </span>
              )}

              <span>
                <b className='font-medium'>Нэр: </b>
                <span>{getIfEmpty(docs?.firstName)}</span>
              </span>
            </li>

            <li className='grid grid-cols-2 gap-2'>
              <span>
                <b className='font-medium'>РД: </b>
                <span>{getIfEmpty(docs?.registerNo)}</span>
              </span>

              <span>
                <b className='font-medium'>Илгээсэн огноо: </b>
                <span>
                  {getIfEmpty(
                    moment(docs?.updatedAt).format(dateFormats.WITH_TIME)
                  )}
                </span>
              </span>
            </li>
          </ul>

          <div className='grid grid-cols-2 gap-4'>
            {docs?.files?.map((file) => (
              <Photo
                key={uuid()}
                className='w-full sm:w-[400px]'
                image={file}
              />
            ))}
          </div>

          {isReject && (
            <div className='flex flex-col gap-1'>
              <b className='font-medium'>Татгалзсан шалтгаанаа сонгоно уу</b>
              <textarea
                placeholder='Бичих...'
                rows={3}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
          )}
        </div>
      </Modal>

      <Box
        title={title}
        noDivider
      >
        <Table
          api='/admin/files'
          columns={verifyC}
          loading={isLoading}
          actions={[
            {
              key: 'DOC',
              icon: <SlDocs size={16} />,
              label: 'Бичиг баримт',
            },
          ]}
          actionsHandler={actionsHandler}
        />
      </Box>
    </AdminLayout>
  );
};

export default Verify;
