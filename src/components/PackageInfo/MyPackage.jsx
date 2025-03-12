'use client';

import { useEffect, useState } from 'react';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { formatAmount } from '@/lib/helper';
import { Photo } from '@/ui';
import {
  CorporateIcon,
  DashboardIcon,
  InfinityIcon,
  ParkIncomeIcon,
  PeopleIcon,
  PeopleTeamIcon,
  PersonIcon,
  StarOutline,
  ThunderIcon,
  TransactionIcon,
} from '@/utils/icons';
import { apiList, callGet } from '@/axios/api';

const MyPackage = () => {
  const [data, setData] = useState();

  useEffect(() => {
    callGet(`${apiList.payment}/user`).then((res) => {
      if (res?.status) {
        setData(res.data);
      }
    });
  }, []);

  let DATA = '';

  if (data) {
    if (String(data.packageName).includes('Welcome')) {
      DATA = {
        icon: '/images/logo_white.png',
        desc: 'Шинэ хэрэглэгчдэд зориулсан онцгой багц',
        text1: {
          icon: <PersonIcon />,
          title: `${data.availableEmployeeCnt}/${data.employeeCnt} ажилтан`,
          text: `Та ${data.availableEmployeeCnt} хүртэлх ажилтан бүртгэх боломжтой`,
        },
        text2: {
          icon: (
            <StarOutline
              size={18}
              color='#222222'
            />
          ),
          title: '8 үйлчилгээ бүртгэх',
          text: 'Бүх төрлийн үйлчилгээнүүд',
        },
        text3: {
          icon: <TransactionIcon />,
          title: 'Гүйлгээний тайлан харах эрх',
          text: 'Timex дээр хийгдсэн гүйлгээ бүр',
        },
      };
    }

    if (String(data.packageName).includes('Pro')) {
      DATA = {
        icon: <ThunderIcon />,
        desc: 'Хувиараа бие даасан үйлчилгээ эрхлэгчдэд тохиромжтой',
        text1: {
          icon: <PersonIcon />,
          title: `${data.availableEmployeeCnt}/${data.employeeCnt} ажилтан`,
          text: `Та ${data.availableEmployeeCnt} хүртэлх ажилтан бүртгэх боломжтой`,
        },
        text2: {
          icon: <InfinityIcon />,
          title: 'Хязгааргүй үйлчилгээ бүртгэх',
          text: 'Бүх төрлийн үйлчилгээнүүд',
        },
        text3: {
          icon: <TransactionIcon />,
          title: 'Гүйлгээний тайлан харах эрх',
          text: 'Timex дээр хийгдсэн гүйлгээ бүр',
        },
      };
    }

    if (String(data.packageName).includes('Team')) {
      DATA = {
        icon: <PeopleTeamIcon />,
        desc: 'Хоёроос дээш хүнтэй хамт олон байгууллагад тохиромжтой',
        text1: {
          icon: <PeopleIcon />,
          title: `${data.availableEmployeeCnt}/${data.employeeCnt} ажилтан`,
          text: `Та ${data.availableEmployeeCnt} хүртэлх ажилтан бүртгэх боломжтой`,
        },
        text2: {
          icon: <InfinityIcon />,
          title: 'Хязгааргүй үйлчилгээ бүртгэх',
          text: 'Бүх төрлийн үйлчилгээнүүд',
        },
        text3: {
          icon: <ParkIncomeIcon />,
          title: 'Тайлан харах болон татах эрх',
          text: 'Захиалга, гүйлгээ, орлого',
        },
      };
    }

    if (String(data.packageName).includes('Business')) {
      DATA = {
        icon: <CorporateIcon />,
        desc: 'Олон салбартай томоохон бизнесийн үйл ажиллагааг дээшлүүлэхэд тохиромжтой',
        text1: {
          icon: <InfinityIcon />,
          title: `${data.employeeCnt} ажилтан`,
          text: 'Хэдэн ч ажилтантай байж болно',
        },
        text2: {
          icon: <InfinityIcon />,
          title: 'Хязгааргүй үйлчилгээ бүртгэх',
          text: 'Бүх төрлийн үйлчилгээнүүд',
        },
        text3: {
          icon: <DashboardIcon />,
          title: 'Салбарын нэгдсэн удирдлага',
          text: 'Нэгдсэн дашбоард харах',
        },
      };
    }
  }

  return (
    <div className='grid lg:grid-cols-2 xl:grid-cols-3 gap-4.5'>
      {data?.packageName && data?.packagePrice && data?.interval && (
        <div className='lg:col-span-2 xl:col-span-1 flex flex-col gap-2 border rounded-3xl p-4.5'>
          {String(data.packageName).includes('Welcome') ? (
            <div className='w-10 h-10 flex justify-center items-center border rounded-full pr-[2px]'>
              <Photo
                className='w-5'
                image={DATA.icon}
                noIMG_URL
              />
            </div>
          ) : (
            DATA.icon
          )}

          <span>
            <b className='text-primary'>{data.packageName}</b>
            <p className='text-sm text-gray-500'>{DATA.desc}</p>
          </span>

          <span className='flex items-end'>
            <b className='text-2xl'>
              {formatAmount(data.packagePrice).formatted}
            </b>
            <p className='text-sm text-gray-500 pb-1'>/{data.interval}</p>
          </span>
        </div>
      )}

      {data?.startDate && data?.endDate && data?.remainingDays && (
        <div className='grid grid-cols-2 gap-4.5 text-sm'>
          <div className='flex flex-col border rounded-3xl p-4.5'>
            <p className='text-gray-500'>Эхлэх</p>
            <b>{moment(data.startDate).format(dateFormats.WITHOUT_TIME)}</b>
          </div>

          <div className='flex flex-col border rounded-3xl p-4.5'>
            <p className='text-gray-500'>Дуусах</p>
            <b>{moment(data.endDate).format(dateFormats.WITHOUT_TIME)}</b>
          </div>

          <div className='col-span-2 flex flex-col justify-center items-center border rounded-3xl p-4.5'>
            <p className='text-gray-500'>Үлдсэн хугацаа</p>
            <p className='text-primary'>{data.remainingDays} өдөр</p>
          </div>
        </div>
      )}

      {DATA.text1 && DATA.text2 && DATA.text3 && (
        <ul className='flex flex-col justify-between gap-4'>
          <li className='flex items-center gap-3'>
            <div className='min-w-8 h-8 flex justify-center items-center border rounded-full'>
              {DATA.text1?.icon}
            </div>

            <span>
              <b className='font-medium'>{DATA.text1?.title}</b>
              <p className='text-gray-500 text-sm'>{DATA.text1?.text}</p>
            </span>
          </li>

          <li className='flex items-center gap-3'>
            <div className='min-w-8 h-8 flex justify-center items-center border rounded-full'>
              {DATA.text2?.icon}
            </div>

            <span>
              <b className='font-medium'>{DATA.text2?.title}</b>
              <p className='text-gray-500 text-sm'>{DATA.text2?.text}</p>
            </span>
          </li>

          <li className='flex items-center gap-3'>
            <div className='min-w-8 h-8 flex justify-center items-center border rounded-full'>
              {DATA.text3?.icon}
            </div>

            <span>
              <b className='font-medium'>{DATA.text3?.title}</b>
              <p className='text-gray-500 text-sm'>{DATA.text3?.text}</p>
            </span>
          </li>
        </ul>
      )}
    </div>
  );
};

export default MyPackage;
