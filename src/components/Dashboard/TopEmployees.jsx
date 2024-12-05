import { useCallback, useEffect, useState } from 'react';
import { Table } from '@/ui';
import { apiList, callGet } from '@/axios/api';
import { dashboardTopEmpC } from '@/lib/TableColumns/dashboardTopEmpC';

const TopEmployees = ({ branchID, lastMonth }) => {
  const [byOrder, setByOrder] = useState([]);
  const [byRate, setByRate] = useState([]);

  const fetchData = useCallback(
    (endPoint, setState) => {
      const mainAPI = apiList.dashboard + endPoint;
      let apiURL = '';

      if (branchID && lastMonth) {
        apiURL = mainAPI + `?id=${branchID}&dateType=${lastMonth}`;
      } else if (branchID && !lastMonth) {
        apiURL = mainAPI + `?id=${branchID}`;
      } else if (!branchID && lastMonth) {
        apiURL = mainAPI + `?dateType=${lastMonth}`;
      } else {
        apiURL = mainAPI;
      }

      callGet(apiURL).then((res) => {
        res?.status && setState(res.data);
      });
    },
    [branchID, lastMonth]
  );

  useEffect(() => {
    fetchData('/employee/order', setByOrder);
    fetchData('/employee/rate', setByRate);
  }, [fetchData]);

  return (
    <div className='grid grid-cols-1 xl:grid-cols-2 gap-6'>
      <div className='h-fit bg-white border-2 border-dark_grey rounded-3xl'>
        <Table
          data={byOrder ?? []}
          columns={dashboardTopEmpC('rate')}
          noFilter
          noPagination
        />
      </div>

      <div className='h-fit bg-white border-2 border-dark_grey rounded-3xl'>
        <Table
          data={byRate ?? []}
          columns={dashboardTopEmpC('order')}
          noFilter
          noPagination
        />
      </div>
    </div>
  );
};

export default TopEmployees;
