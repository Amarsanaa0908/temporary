'use client';

import { useCallback, useEffect, useState } from 'react';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { DollIcon, DoubleMailIcon } from '@/utils/icons';
import { useMainContext } from '@/context/MainContext';
import { BackedIcon } from '@/ui';
import { apiList, callGet, callPatch, callPost } from '@/axios/api';
import AdminLayout from '@/layouts/AdminLayout';
import Box from '@/utils/Box';

const Notification = ({ title }) => {
  const { fecthUserInfo } = useMainContext();

  const [data, setData] = useState([]);

  const fetchData = useCallback(() => {
    callGet(`${apiList.notification}/?sort=-createdAt`).then((res) => {
      if (res?.items?.length > 0) {
        setData(res.items);
      }
    });
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const readAllHandler = () => {
    callPatch(`${apiList.notification}/`).then((res) => {
      if (res?.status) {
        fecthUserInfo();
        fetchData();
      }
    });
  };

  const actionHandler = (id, val) => {
    callPost(`${apiList.branch}/handle`, {
      id,
      accepted: val,
    }).then((res) => {
      if (res?.status) {
        fetchData();
      }
    });
  };

  const renderBell = (item) => (
    <BackedIcon
      outsideColor='#f7f4ff'
      insideColor='#f1ecff'
    >
      <DollIcon
        color='var(--primary-color)'
        fillColor={item.isRead === 0 ? 'var(--primary-color)' : 'none'}
      />
    </BackedIcon>
  );

  return (
    <AdminLayout>
      <Box
        title={title}
        right={
          <button
            className='text_btn click_effect hidden sm:flex gap-1 text-primary text-sm'
            onClick={readAllHandler}
          >
            <DoubleMailIcon /> Бүгдийг уншсан болгох
          </button>
        }
        noBodyPadding
      >
        <button
          className='text_btn click_effect sm:hidden gap-1 text-primary mx-auto mt-4.5'
          onClick={readAllHandler}
        >
          <DoubleMailIcon /> Бүгдийг уншсан болгох
        </button>

        <ul>
          {data.map((item, idx) => (
            <li
              key={item.id}
              className={[
                'flex items-center gap-4.5 px-3 py-4.5',
                idx + 1 < data.length ? 'border-b' : '',
                item.isRead === 0 ? 'bg-primary/5 border-b-grey' : '',
              ].join(' ')}
            >
              <span
                className={[
                  'hidden sm:block',
                  item.isRead === 0 ? 'animate-bell' : '',
                ].join(' ')}
              >
                {renderBell(item)}
              </span>

              <div className='flex flex-col gap-1 sm:gap-3'>
                <div className='text-sm'>
                  <div className='flex items-center gap-3 mb-3'>
                    <div
                      className={[
                        'block sm:hidden',
                        item.isRead === 0 ? 'animate-bell' : '',
                      ].join(' ')}
                    >
                      {renderBell(item)}
                    </div>

                    <div className='flex flex-col lg:flex-row lg:gap-1'>
                      <b>{item.title}</b>
                      <span className='hidden lg:block'>•</span>

                      <span className='text-primary'>
                        {moment(item.createdAt).format(dateFormats.WITH_TIME)}
                      </span>
                    </div>
                  </div>

                  <p className='px-2 sm:px-0'>{item.content}</p>
                </div>

                {item.actionable && (
                  <div className='flex justify-center sm:justify-start gap-3 text-sm'>
                    <button
                      className='normal_btn h-auto py-1'
                      onClick={() => actionHandler(item.link, '0')}
                    >
                      Татгалзах
                    </button>

                    <button
                      className='h-auto py-1'
                      onClick={() => actionHandler(item.link, '1')}
                    >
                      Зөвшөөрөх
                    </button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Box>
    </AdminLayout>
  );
};

export default Notification;
