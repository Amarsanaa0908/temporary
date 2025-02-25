'use client';

import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { USER_ROLES } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { createUUID, formatAmount } from '@/lib/helper';
import {
  CorporateIcon,
  DashboardIcon,
  InfinityIcon,
  ParkIncomeIcon,
  PeopleTeamIcon,
  PersonIcon,
  ThunderIcon,
  TransactionIcon,
} from '@/utils/icons';
import { Modal } from '@/ui';
import Setting from '../Modals/Packages/Setting';
import Activation from '../Modals/Packages/Activation';

const Items = ({
  interval,
  activatedPack,
  settingLoading,
  packPro,
  packTeam,
  packBusiness,
  setSettingLoading,
}) => {
  const router = useRouter();
  const pathname = usePathname();

  const searchParams = useSearchParams();
  const payType = searchParams.get('type');

  const [selectedPack, setSelectedPack] = useState({});
  const [openActivation, setOpenActivation] = useState(false);
  const [openSetting, setOpenSetting] = useState(false);

  let PACK_PRO;
  let PACK_TEAM;
  let PACK_BUSINESS;

  if (packPro) {
    PACK_PRO = {
      icon: <ThunderIcon />,
      desc: 'Хувиараа бие даасан үйлчилгээ эрхлэгчдэд тохиромжтой',
      texts: [
        {
          icon: <PersonIcon />,
          title: `1-${packPro.employeeCnt} ажилтан`,
          text: `${packPro.employeeCnt} хүртэл бүртгэх боломжтой`,
        },
        {
          icon: <InfinityIcon />,
          title: 'Хязгааргүй үйлчилгээ бүртгэх',
          text: 'Бүх төрлийн үйлчилгээнүүд',
        },
        {
          icon: <TransactionIcon />,
          title: 'Гүйлгээний тайлан харах эрх',
          text: 'Timex дээр хийгдсэн гүйлгээ бүр',
        },
      ],
    };
  }

  if (packTeam) {
    PACK_TEAM = {
      icon: <PeopleTeamIcon />,
      desc: 'Хоёроос дээш хүнтэй хамт олон байгууллагад тохиромжтой',
      texts: [
        {
          icon: <PersonIcon />,
          title: `1-${packTeam.employeeCnt} ажилтан`,
          text: `${packTeam.employeeCnt} хүртэл бүртгэх боломжтой`,
        },
        {
          icon: <InfinityIcon />,
          title: 'Хязгааргүй үйлчилгээ бүртгэх',
          text: 'Бүх төрлийн үйлчилгээнүүд',
        },
        {
          icon: <ParkIncomeIcon />,
          title: 'Тайлан харах эрх',
          text: 'Захиалга, гүйлгээ, орлого',
        },
      ],
    };
  }

  if (packBusiness) {
    PACK_BUSINESS = {
      icon: <CorporateIcon />,
      desc: 'Олон салбартай томоохон бизнесийн үйл ажиллагааг дээшлүүлэхэд тохиромжтой',
      texts: [
        {
          icon: <InfinityIcon />,
          title: 'Ажилтны тоо хязгааргүй',
          text: 'Хэдэн ч ажилтантай байж болно',
        },
        {
          icon: <InfinityIcon />,
          title: 'Хязгааргүй үйлчилгээ бүртгэх',
          text: 'Бүх төрлийн үйлчилгээнүүд',
        },
        {
          icon: <DashboardIcon />,
          title: 'Салбарын нэгдсэн удирдлага',
          text: 'Нэгдсэн дашбоард харах',
        },
      ],
    };
  }

  const getAmount = (main, saled) => {
    let amount = main;

    if (saled && saled > 0) {
      amount = saled;
    }

    return formatAmount(amount).formatted;
  };

  const buttonDisabledChecker = (pack) => {
    if (payType === 'extend') {
      return activatedPack?.id !== pack.id;
    }

    if (payType === 'upgrade') {
      const activatedPrice = parseInt(activatedPack?.packagePrice);

      return activatedPrice >= parseInt(pack.amt);
    }
  };

  const activeHandler = (num) => {
    if (getUserRole() === USER_ROLES.super) {
      setOpenSetting(true);
    } else {
      setOpenActivation(true);
    }

    switch (num) {
      case 1:
        setSelectedPack(packPro);
        break;

      case 2:
        setSelectedPack(packTeam);
        break;

      case 3:
        setSelectedPack(packBusiness);
        break;
    }
  };

  const onClickHandler = (num) => {
    if (pathname === '/welcome-free/info') {
      router.push('/login?from=welcome');
    } else if (
      getUserRole() === USER_ROLES.branch &&
      (num === 1 || num === 2)
    ) {
      Modal.warning({
        width: 480,
        content: (
          <div className='flex flex-col gap-4'>
            <p>
              Таны сонгосон багц нь салбаруудын нэгдсэн удирдлагын дэлгэцэнд
              мэдээллээ харуулах боломжгүй багц болохыг анхаарна уу!
            </p>

            <p>
              Санал болгох багц: <b>Timex Business</b>
            </p>
          </div>
        ),
        yesText: 'Ойлголоо',
        noText: 'Буцах',
        yesOnClick: (id) => {
          activeHandler(num);
          Modal.hide(id);
        },
      });
    } else {
      activeHandler(num);
    }
  };

  return (
    packPro &&
    packTeam &&
    packBusiness && (
      <div className='grid lg:grid-cols-2 xl:grid-cols-3 gap-4.5'>
        <Activation
          open={openActivation}
          payType={payType}
          activatedID={activatedPack?.id}
          id={selectedPack.id}
          setOpen={setOpenActivation}
        />

        <Setting
          loading={settingLoading}
          selectedPack={selectedPack}
          open={openSetting}
          setSettingLoading={setSettingLoading}
          setOpen={setOpenSetting}
        />

        <div className='flex flex-col justify-between border rounded-3xl p-4.5'>
          <div className='flex flex-col gap-2'>
            <span className='max-w-10 h-10 flex justify-center items-center border rounded-full'>
              {PACK_PRO.icon}
            </span>

            <b>{packPro.name}</b>
            <p className='text-sm text-gray-500'>{PACK_PRO.desc}</p>

            <div className='h-14 flex flex-col justify-end'>
              {packPro?.total > 0 && (
                <div className='flex items-end gap-3'>
                  <p className='line-through'>
                    {formatAmount(packPro?.amt).formatted}
                  </p>

                  <p className='text-sm'>-{packPro?.discount}%</p>
                </div>
              )}

              <div className='flex items-end'>
                <b className='text-xl'>
                  {getAmount(packPro?.amt, packPro?.total)}
                </b>
                <p className='text-sm text-gray-500 pb-[2px]'>/{interval}</p>
              </div>
            </div>

            <ul className='flex flex-col justify-between gap-4 border-t pt-3 mt-1 mb-3'>
              {PACK_PRO.texts.map((item) => (
                <li
                  key={createUUID()}
                  className='flex items-center gap-2 text-sm'
                >
                  <div className='min-w-8 h-8 flex justify-center items-center border rounded-full'>
                    {item.icon}
                  </div>

                  <span>
                    <b className='font-medium'>{item.title}</b>
                    <p className='text-gray-500'>{item.text}</p>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className='border-t pt-2'>
            <button
              className='normal_btn w-full bg-grey text-dark mt-2'
              disabled={buttonDisabledChecker(packPro)}
              onClick={() => onClickHandler(1)}
            >
              {getUserRole() === USER_ROLES.super
                ? 'Тохируулах'
                : 'Идэвхжүүлэх'}
            </button>
          </div>
        </div>

        <div
          className='flex flex-col justify-between border rounded-3xl p-4.5'
          style={{
            background:
              'radial-gradient(88.95% 88.95% at 50% 11.05%,rgba(236, 0, 255, 0.11) 7.19%,rgba(239, 204, 94, 0.12) 50.73%,rgba(64, 255, 61, 0.05) 77.62%,rgba(255, 255, 255, 0.15) 100%),#fff',
          }}
        >
          <div className='flex flex-col gap-2'>
            <div className='flex justify-between'>
              <span className='w-10 h-10 flex justify-center items-center bg-white border rounded-full'>
                {PACK_TEAM.icon}
              </span>

              {getUserRole() === USER_ROLES.super || (
                <p className='h-fit bg-white rounded-full text-sm px-2 py-[2px]'>
                  Санал болгох
                </p>
              )}
            </div>

            <b>{packTeam.name}</b>
            <p className='text-sm text-gray-500'>{PACK_TEAM.desc}</p>

            <div className='h-14 flex flex-col justify-end'>
              {packTeam?.total > 0 && (
                <div className='flex items-end gap-3'>
                  <p className='line-through'>
                    {formatAmount(packTeam?.amt).formatted}
                  </p>

                  <p className='text-sm'>-{packTeam?.discount}%</p>
                </div>
              )}

              <div className='flex items-end '>
                <b className='text-xl'>
                  {getAmount(packTeam?.amt, packTeam?.total)}
                </b>
                <p className='text-sm text-gray-500 pb-[2px]'>/{interval}</p>
              </div>
            </div>

            <ul className='flex flex-col justify-between gap-4 border-t pt-3 mt-1 mb-3'>
              {PACK_TEAM.texts.map((item) => (
                <li
                  key={createUUID()}
                  className='flex items-center gap-2 text-sm'
                >
                  <div className='min-w-8 h-8 flex justify-center items-center border rounded-full'>
                    {item.icon}
                  </div>

                  <span>
                    <b className='font-medium'>{item.title}</b>
                    <p className='text-gray-500'>{item.text}</p>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className='border-t pt-2'>
            <button
              className='normal_btn w-full bg-dark text-grey mt-2'
              disabled={buttonDisabledChecker(packTeam)}
              onClick={() => onClickHandler(2)}
            >
              {getUserRole() === USER_ROLES.super
                ? 'Тохируулах'
                : 'Идэвхжүүлэх'}
            </button>
          </div>
        </div>

        <div className='flex flex-col justify-between border rounded-3xl p-4.5'>
          <div className='flex flex-col gap-2'>
            <span className='w-10 h-10 flex justify-center items-center border rounded-full'>
              {PACK_BUSINESS.icon}
            </span>

            <b>{packBusiness.name}</b>
            <p className='text-sm text-gray-500'>{PACK_BUSINESS.desc}</p>

            <div className='h-14 flex flex-col justify-end'>
              {packBusiness?.total > 0 && (
                <div className='flex items-end gap-3'>
                  <p className='line-through'>
                    {formatAmount(packBusiness?.amt).formatted}
                  </p>

                  <p className='text-sm'>-{packBusiness?.discount}%</p>
                </div>
              )}

              <div className='flex items-end'>
                <b className='text-xl'>
                  {getAmount(packBusiness?.amt, packBusiness?.total)}
                </b>
                <p className='text-sm text-gray-500 pb-[2px]'>/{interval}</p>
              </div>
            </div>

            <ul className='flex flex-col justify-between gap-4 border-t pt-3 mt-1 mb-3'>
              {PACK_BUSINESS.texts.map((item) => (
                <li
                  key={createUUID()}
                  className='flex items-center gap-2 text-sm'
                >
                  <div className='min-w-8 h-8 flex justify-center items-center border rounded-full'>
                    {item.icon}
                  </div>

                  <span>
                    <b className='font-medium'>{item.title}</b>
                    <p className='text-gray-500'>{item.text}</p>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className='border-t pt-2'>
            <button
              className='normal_btn w-full bg-grey text-dark mt-2'
              disabled={buttonDisabledChecker(packBusiness)}
              onClick={() => onClickHandler(3)}
            >
              {getUserRole() === USER_ROLES.super
                ? 'Тохируулах'
                : 'Идэвхжүүлэх'}
            </button>
          </div>
        </div>
      </div>
    )
  );
};

export default Items;
