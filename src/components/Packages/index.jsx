'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Photo, RadioButton } from '@/ui';
// import { useMainContext } from '@/context/MainContext';
// import { useAlert } from '@/context/AlertContext';
import { getUserRole } from '@/lib/auth';
import useDaysTimer from '@/lib/hook/daysTimer';
import { apiList, callGet } from '@/axios/api';
import Box from '@/utils/Box';
import StartWelcomeFree from '@/components/Modals/StartWelcomeFree';
import Items from './Items';

const WELCOME_DATE = process.env.NEXT_PUBLIC_WELCOME_DATE;

const Packages = ({ title = '', subtitle, noShadow = false }) => {
  const TIME = useDaysTimer(WELCOME_DATE);

  // const router = useRouter();
  const pathname = usePathname();

  // const { setReload, fetchUserStatus } = useMainContext();
  // const { showAlert, hideAlert } = useAlert();

  const [activatedPack, setActivatedPack] = useState();
  const [intervals, setIntervals] = useState([]);
  const [checkedIntervalName, setCheckedIntervalName] = useState('Сараар');
  const [checkedIntervalCode, setCheckedIntervalCode] = useState(
    'PAYMENT_INTERVAL_MONTH'
  );

  const [openModal, setOpenModal] = useState(false);
  const [settingLoading, setSettingLoading] = useState(false);
  const [packPro, setPackPro] = useState({});
  const [packTeam, setPackTeam] = useState({});
  const [packBusiness, setPackBusiness] = useState({});

  useEffect(() => {
    callGet(`${apiList.ref}filters=["parent_code","PAYMENT_INTERVAL"]`).then(
      (res) => {
        if (res?.items?.length > 0) {
          setIntervals(res.items);
        }
      }
    );
  }, []);

  useEffect(() => {
    if (getUserRole() !== 'SUPER_ADMIN' && pathname !== '/welcome-free/info') {
      callGet(`${apiList.payment}/user`).then((res) => {
        if (res?.status) {
          setActivatedPack(res.data);
        }
      });
    }
  }, [pathname]);

  useEffect(() => {
    let API = `${apiList.payment}/conf`;

    if (getUserRole() === 'SUPER_ADMIN') {
      API = `${apiList.admin}/package`;
    }

    callGet(`${API}?filters=["intervalCode", "${checkedIntervalCode}"]`).then(
      (res) => {
        if (res?.items) {
          const { items } = res;

          const pack_pro = items?.find((item) =>
            String(item.name).includes('Pro')
          );
          const pack_team = items?.find((item) =>
            String(item.name).includes('Team')
          );
          const pack_business = items?.find((item) =>
            String(item.name).includes('Business')
          );

          setPackPro(pack_pro);
          setPackTeam(pack_team);
          setPackBusiness(pack_business);
        }
      }
    );
  }, [settingLoading, checkedIntervalCode]);

  // const activeFreePack = () => {
  //   showAlert({
  //     width: 400,
  //     content: 'Та үнэгүй хувилбарыг авах гэж байна',
  //     onYes: async () => {
  //       hideAlert();
  //       setReload(true);

  //       await callPost(`${apiList.payment}/free`).then((res) => {
  //         if (res?.status) {
  //           router.push('/package-info');
  //           fetchUserStatus();
  //         }

  //         setReload(false);
  //       });
  //     },
  //   });
  // };

  return (
    <div className='flex flex-col gap-4.5'>
      <Box
        title={title}
        subtitle={subtitle}
        // right={
        //   getUserRole() === 'SUPER_ADMIN' || activatedPack ? null : (
        //     <button onClick={activeFreePack}>Үнэгүй турших</button>
        //   )
        // }
        noShadow={noShadow}
      >
        <b className='text-lg font-medium'>Багцын хугацаа</b>
        <div className='flex flex-wrap gap-x-4.5 gap-y-2 mt-1 mb-6'>
          {intervals.map((item) => (
            <button
              key={item.code}
              className='normal_btn h-auto gap-4.5 text-gray-600 font-medium rounded-2xl px-3 py-2 hover:border-gray-200 hover:shadow-none'
              onClick={() => {
                setCheckedIntervalCode(item.code);
                setCheckedIntervalName(item.name);
              }}
            >
              {item.name}

              <RadioButton
                id={item.code}
                name='interval'
                value={item.code}
                checked={checkedIntervalCode === item.code}
                onChange={(e) => setCheckedIntervalCode(e.target.value)}
              />
            </button>
          ))}
        </div>

        <Items
          interval={checkedIntervalName}
          activatedPack={activatedPack}
          settingLoading={settingLoading}
          packPro={packPro}
          packTeam={packTeam}
          packBusiness={packBusiness}
          setSettingLoading={setSettingLoading}
        />
      </Box>

      <StartWelcomeFree
        open={openModal}
        setOpen={setOpenModal}
      />

      <Box noShadow={noShadow}>
        <div className='flex flex-col items-center gap-16 my-12'>
          <span className='lg:w-2/3 text-center'>
            <h3 class='w-fit bg-[linear-gradient(90deg,#555555,#000000,#555555)] bg-clip-text text-transparent text-4xl lg:text-5xl xl:text-7xl'>
              Шинэ хэрэглэгчдэд зориулсан онцгой багц
            </h3>
          </span>

          <ul className='grid grid-cols-2 md:grid-cols-4 gap-4.5 md:gap-12'>
            <li className='flex flex-col items-center'>
              <p className='text-gray-400 text-sm'>Захиалга</p>
              <Photo
                className='my-auto'
                image='/images/infinity.svg'
                noIMG_URL
              />
            </li>

            <li className='flex flex-col items-center'>
              <p className='text-gray-400 text-sm'>Ажилтан</p>
              <b className='text-6xl font-second'>1</b>
            </li>

            <li className='flex flex-col items-center'>
              <p className='text-gray-400 text-sm'>Үнэ</p>
              <b className='flex text-6xl font-second'>
                0<p className='text-base mt-auto'>₮</p>
              </b>
            </li>

            <li className='flex flex-col items-center'>
              <p className='text-gray-400 text-sm'>Үйлчилгээ</p>
              <b className='text-6xl font-second'>8</b>
            </li>
          </ul>
        </div>

        <ul className='w-fit flex flex-col md:flex-row items-center gap-6 bg-dark text-white rounded-3xl font-second px-8 py-4 mx-auto'>
          <li className='flex gap-1 items-end font-thin'>
            <p className='text-6xl leading-none'>{TIME.days}</p>
            <p className='text-sm leading-loose'>өдөр</p>
          </li>

          <li className='flex gap-1 items-end font-thin'>
            <p className='text-6xl leading-none text-end'>{TIME.hours}</p>
            <p className='text-sm leading-loose'>цаг</p>
          </li>

          <li className='flex gap-1 justify-center md:justify-start items-end font-thin'>
            <p className='w-[76px] text-6xl leading-none text-end'>
              {TIME.minutes}
            </p>
            <p className='text-sm leading-loose'>минут</p>
          </li>

          <li className='flex gap-1 justify-center md:justify-start items-end font-thin'>
            <p className='w-[76px] text-6xl leading-none text-end'>
              {TIME.seconds}
            </p>
            <p className='text-sm leading-loose'>секунд</p>
          </li>
        </ul>

        <div className='flex flex-col justify-center items-center gap-2 mt-12 mb-6'>
          <button
            className='bg-[linear-gradient(90deg,#FF0000,#0073FF)] text-sm border-0 rounded-full px-10 hover:border-2'
            onClick={() => setOpenModal(true)}
          >
            Одоо эхлэх
          </button>

          <p className='text-gray-400 text-sm'>Одоо л цаг нь...</p>
        </div>
      </Box>
    </div>
  );
};

export default Packages;
