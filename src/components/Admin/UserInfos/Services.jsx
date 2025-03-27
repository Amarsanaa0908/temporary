'use client';

import { useState } from 'react';
import { Table } from '@/ui';
import { listC } from '@/lib/TableColumns/Admin/User/services/listC';

const Services = ({ userID }) => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <Table
      api='/service/list'
      customQuery={`&id=${userID}`}
      columns={listC(setIsLoading)}
      loading={isLoading}
    />
  );
};

export default Services;
