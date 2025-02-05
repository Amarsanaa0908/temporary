'use client';

import { useEffect, useState } from 'react';
import { InfoCol, InfoData, InfoLabel, InfoRow, Infos } from '@/ui/Infos';
import { Modal, Switch } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const ReportRoleSettings = ({ data, open, setIsLoading, setOpen }) => {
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
    setIsLoading(true);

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
        setIsLoading(false);
      }
    });
  };

  return (
    <Modal
      width={420}
      title='Тайлангын эрхийн тохиргоо'
      open={open}
      onOK={saveOnClick}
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
        <li className='flex justify-between'>
          <b className='text-nowrap text-sm sm:text-base'>
            Гүйлгээний тайлан харах:
          </b>
          <Switch
            checked={roles?.accReport}
            onChange={(checked) => onChange('accReport', !checked)}
          />
        </li>

        <li className='flex justify-between'>
          <b className='text-nowrap text-sm sm:text-base'>
            Гүйлгээний тайлан татах:
          </b>
          <Switch
            checked={roles?.accExcel}
            onChange={(checked) => onChange('accExcel', !checked)}
          />
        </li>

        <li className='flex justify-between'>
          <b className='text-nowrap text-sm sm:text-base'>
            Захиалгын тайлан харах:
          </b>
          <Switch
            checked={roles?.orderReport}
            onChange={(checked) => onChange('orderReport', !checked)}
          />
        </li>

        <li className='flex justify-between'>
          <b className='text-nowrap text-sm sm:text-base'>
            Захиалгын тайлан татах:
          </b>
          <Switch
            checked={roles?.orderExcel}
            onChange={(checked) => onChange('orderExcel', !checked)}
          />
        </li>

        <li className='flex justify-between'>
          <b className='text-nowrap text-sm sm:text-base'>
            Орлогын тайлан харах:
          </b>
          <Switch
            checked={roles?.incomeReport}
            onChange={(checked) => onChange('incomeReport', !checked)}
          />
        </li>

        <li className='flex justify-between'>
          <b className='text-nowrap text-sm sm:text-base'>
            Орлогын тайлан татах:
          </b>
          <Switch
            checked={roles?.incomeExcel}
            onChange={(checked) => onChange('incomeExcel', !checked)}
          />
        </li>

        <li className='flex justify-between'>
          <b className='text-nowrap text-sm sm:text-base'>Топ тайлан харах:</b>
          <Switch
            checked={roles?.topReport}
            onChange={(checked) => onChange('topReport', !checked)}
          />
        </li>

        <li className='flex justify-between'>
          <b className='text-nowrap text-sm sm:text-base'>Топ тайлан татах:</b>
          <Switch
            checked={roles?.topExcel}
            onChange={(checked) => onChange('topExcel', !checked)}
          />
        </li>
      </ul>
    </Modal>
  );
};

export default ReportRoleSettings;
