'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { RadioButton } from '@/ui';
// import { useMainContext } from '@/context/MainContext';
// import { useAlert } from '@/context/AlertContext';
import { getUserRole } from '@/lib/auth';
import { apiList, callGet, callPost } from '@/axios/api';
import Box from '@/utils/Box';
import Items from './Items';

const Packages = ({ title = '', subtitle, noShadow = false }) => {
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
  );
};

export default Packages;
