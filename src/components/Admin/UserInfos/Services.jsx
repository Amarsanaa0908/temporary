'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { servicesC } from '@/lib/TableColumns/Admin/User/servicesC';

const Services = ({ userID }) => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <Table
      api='/service/list'
      customQuery={`&id=${userID}`}
      columns={servicesC(setIsLoading)}
      loading={isLoading}
    />
  );
};

export default Services;
