'use client';

import { useEffect, useState } from 'react';
import { Select } from '@/ui';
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
          value: item.employeeId,
          label: item.name ? item.name : 'Угаасаа хоосон бнадаг',
          data: item,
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
