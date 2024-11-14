'use client';

import { useEffect, useState } from 'react';
import Modal from 'react-minimal-modal';
import { InfoCol, InfoData, InfoLabel, InfoRow, Infos } from '@/ui/Infos';
import { Switch } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { apiList, callPost } from '@/axios/api';

const ReportRoleSettings = ({ data, open, setOpen }) => {
  const { setReload } = useMainContext();

  const [roles, setRoles] = useState({});

  useEffect(() => {
    if (open && data) {
      setRoles(data);
    }
  }, [open, data]);

  const onChange = (name, checked) => {
    const _roles = { ...roles, [name]: checked };

    setRoles(_roles);
  };

  const saveOnClick = () => {
    setReload(true);

    const ROLES = {
      code: data.code,
      accReport: roles?.accReport,
      accExcel: roles?.accExcel,
      orderReport: roles?.orderReport,
      orderExcel: roles?.orderExcel,
      incomeReport: roles?.incomeReport,
      incomeExcel: roles?.incomeExcel,
      topReport: roles?.topReport,
      topExcel: roles?.topExcel,
    };

    callPost(`${apiList.admin}/report`, ROLES).then((res) => {
      if (res?.status) {
        setOpen(false);
        setReload(false);
      }
    });
  };

  return (
    <Modal
      title='Тайлангын эрхийн тохиргоо'
      open={open}
      onClose={() => setOpen(false)}
    >
      <Infos>
        <InfoRow>
          <InfoCol>
            <InfoLabel label='Багцын нэр' />
            <InfoData data={data?.name} />
          </InfoCol>

          <InfoCol>
            <InfoLabel label='Багцын хугацаа' />
            <InfoData data={data?.interval} />
          </InfoCol>
        </InfoRow>
      </Infos>

      <ul className='flex flex-col gap-4 mt-4'>
        <li className='flex'>
          <b className='w-52 flex font-medium'>Гүйлгээний тайлан харах:</b>
          <Switch
            checked={roles?.accReport}
            onChange={(checked) => onChange('accReport', checked)}
          />
        </li>

        <li className='flex'>
          <b className='w-52 flex font-medium'>Гүйлгээний тайлан татах:</b>
          <Switch
            checked={roles?.accExcel}
            onChange={(checked) => onChange('accExcel', checked)}
          />
        </li>

        <li className='flex'>
          <b className='w-52 flex font-medium'>Захиалгын тайлан харах:</b>
          <Switch
            checked={roles?.orderReport}
            onChange={(checked) => onChange('orderReport', checked)}
          />
        </li>

        <li className='flex'>
          <b className='w-52 flex font-medium'>Захиалгын тайлан татах:</b>
          <Switch
            checked={roles?.orderExcel}
            onChange={(checked) => onChange('orderExcel', checked)}
          />
        </li>

        <li className='flex'>
          <b className='w-52 flex font-medium'>Орлогын тайлан харах:</b>
          <Switch
            checked={roles?.incomeReport}
            onChange={(checked) => onChange('incomeReport', checked)}
          />
        </li>

        <li className='flex'>
          <b className='w-52 flex font-medium'>Орлогын тайлан татах:</b>
          <Switch
            checked={roles?.incomeExcel}
            onChange={(checked) => onChange('incomeExcel', checked)}
          />
        </li>

        <li className='flex'>
          <b className='w-52 flex font-medium'>Топ тайлан харах:</b>
          <Switch
            checked={roles?.topReport}
            onChange={(checked) => onChange('topReport', checked)}
          />
        </li>

        <li className='flex'>
          <b className='w-52 flex font-medium'>Топ тайлан татах:</b>
          <Switch
            checked={roles?.topExcel}
            onChange={(checked) => onChange('topExcel', checked)}
          />
        </li>

        <button
          className='w-full mt-2'
          onClick={saveOnClick}
        >
          Хадгалах
        </button>
      </ul>
    </Modal>
  );
};

export default ReportRoleSettings;
