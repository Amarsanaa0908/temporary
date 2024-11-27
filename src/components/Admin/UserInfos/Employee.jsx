'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { employeeC } from '@/lib/TableColumns/Admin/User/employeeC';

const Employee = ({ userID }) => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <Table
      api='/employee/list'
      customQuery={`&id=${userID}`}
      columns={employeeC(setIsLoading)}
      loading={isLoading}
    />
  );
};

export default Employee;
