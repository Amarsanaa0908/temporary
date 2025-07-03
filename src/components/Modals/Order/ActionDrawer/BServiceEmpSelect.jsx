'use client';

import { useEffect, useState } from 'react';
import { Photo, Select } from '@/ui';
import { apiList, callGet } from '@/axios/api';

const BServiceEmpSelect = ({ serviceID, value, alert, onChange }) => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    callGet(
      `${apiList.employee}/services?filters=[["id","${serviceID}"]]`
    ).then((res) => {
      if (res?.items?.length > 0) {
        const { items } = res;

        const _options = items.map((item) => ({
          data: item,
          value: item.employeeId,
          label: (
            <div className='flex items-center gap-2'>
              <Photo
                className='w-5 h-5'
                image={item?.image}
                avatar
              />

              <p>{item?.name}</p>
            </div>
          ),
        }));

        setEmployees(_options);
      }
    });
  }, [serviceID]);

  return (
    <Select
      options={employees}
      value={value}
      alert={alert}
      onChange={(sel) => onChange(sel)}
    />
  );
};

export default BServiceEmpSelect;
