'use client';

import { useEffect, useState } from 'react';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { createUUID } from '@/lib/helper';
import { InputAddon, Photo, Select } from '@/ui';
import { CleanIcon, SearchingIcon, StarOutline } from '@/utils/icons';
import Box from '@/utils/Box';
import { apiList, callGet } from '@/axios/api';
import AdminLayout from '@/layouts/AdminLayout';

const EmployeeRate = ({ title }) => {
  const [employees, setEmployees] = useState([]);

  const [employeeID, setEmployeeID] = useState('');
  const [rate, setRate] = useState('');
  const [searchVal, setSearchVal] = useState('');

  const [data, setData] = useState([]);

  useEffect(() => {
    callGet(`${apiList.employee}/option`).then((res) => {
      if (res?.items.length > 0) {
        setEmployees(res.items);
      }
    });
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      let apiURL = `${apiList.employee}/rate?sort=-createdAt`;
      let filter = '';

      /* if-uudiin bairshiliig solij bolohgui */
      if (employeeID) {
        filter += `["employeeId","${employeeID}"]`;
      }

      if (rate) {
        if (employeeID) {
          filter += `,["rate","${rate}"]`;
        } else {
          filter += `["rate","${rate}"]`;
        }
      }

      if (searchVal) {
        if (employeeID || rate) {
          filter += `,[["comment","like","${searchVal}"],["OR"],["userNickname","like","${searchVal}"]]`;
        } else {
          filter += `["comment","like","${searchVal}"],["OR"],["userNickname","like","${searchVal}"]`;
        }
      }

      if (filter) {
        apiURL += '&filters=[' + filter + ']';
      }

      const res = await callGet(apiURL);
      setData(res.items);
    };

    fetchData();
  }, [employeeID, rate, searchVal]);

  const resetOnClick = () => {
    setEmployeeID('');
    setRate('');
    setSearchVal('');
  };

  const getEmployeeOptions = () => {
    const options = [];

    if (employees.length > 0) {
      employees.map((item) =>
        options.push({
          value: item.id,
          label: (
            <div className='flex justify-between items-center gap-6'>
              <span className='flex items-center gap-2'>
                <Photo
                  className='w-6 h-6'
                  image={item?.profileImg}
                  avatar
                />

                <p>{item.nickname}</p>
              </span>

              <span className='flex items-center'>
                <StarOutline color='#F79009' />

                <p>{item.rate.toFixed(1)}</p>
              </span>
            </div>
          ),
        })
      );
    }

    return options;
  };

  const getRateOptions = () => {
    return [...Array(5)].map((_, idx) => {
      const number = idx + 1;

      return {
        value: number,
        label: (
          <div className='flex items-center gap-1'>
            {number}

            <StarOutline color='#F79009' />
          </div>
        ),
      };
    });
  };

  return (
    <AdminLayout>
      <Box
        title={title}
        noDivider
        noBodyPadding
      >
        <div className='flex flex-col lg:flex-row gap-x-8 gap-y-3 px-4.5 my-4.5'>
          <div className='w-full flex flex-col lg:flex-row justify-between lg:items-center gap-3'>
            <div className='flex flex-col lg:flex-row gap-x-2 gap-y-3'>
              <span className='min-w-[260px] w-full lg:w-auto'>
                <Select
                  options={getEmployeeOptions()}
                  placeholder='Ажилтан'
                  value={employeeID}
                  onChange={(sel) => setEmployeeID(sel && sel.value)}
                />
              </span>

              <span className='min-w-[120px] w-full lg:w-auto'>
                <Select
                  options={getRateOptions()}
                  placeholder='Үнэлгээ'
                  value={rate}
                  onChange={(sel) => setRate(sel && sel.value)}
                />
              </span>

              <InputAddon
                placeholder='Хайх...'
                after={<SearchingIcon />}
                value={searchVal}
                widthFit
                onChange={(e) => setSearchVal(e.target.value)}
              />
            </div>

            <button
              className='normal_btn h-fit gap-1 p-1 mx-auto lg:mx-0'
              onClick={resetOnClick}
            >
              <p className='block lg:hidden'>Цэвэрлэх</p>
              <CleanIcon />
            </button>
          </div>
        </div>

        <ul>
          {data?.length > 0 ? (
            data.map((item) => (
              <li
                key={createUUID()}
                className='flex flex-col text-sm border-t p-4.5'
              >
                <div className='flex flex-col lg:flex-row lg:gap-1'>
                  <b>{item.userNickname}</b>
                  <span className='hidden lg:block'>•</span>

                  <span className='text-primary'>
                    {moment(item.createdAt).format(dateFormats.WITH_TIME)}
                  </span>
                </div>

                <p className='mt-2'>{item.comment}</p>

                <div className='flex items-center gap-2'>
                  <Photo
                    className='w-8 h-8'
                    image={item?.profileImg}
                    avatar
                  />

                  <div className=''>
                    <span>{item.nickname}</span>

                    <span className='flex'>
                      {[...Array(item.rate)].map((_) => (
                        <StarOutline
                          key={createUUID()}
                          color='#F79009'
                          size={16}
                        />
                      ))}
                    </span>
                  </div>
                </div>
              </li>
            ))
          ) : (
            <center className='font-semibold mb-2'>Хоосон байна</center>
          )}
        </ul>
      </Box>
    </AdminLayout>
  );
};

export default EmployeeRate;
