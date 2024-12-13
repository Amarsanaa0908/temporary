'use client';

import { useCallback, useEffect, useState } from 'react';
import { apiList, callGet } from '@/axios/api';
import BarChart from '../Charts/BarChart';
import StackedBarChart from '../Charts/StackedBar';

const StatusAndIncome = ({ branchID }) => {
  const [statusData, setStatusData] = useState([]);
  const [incomeData, setIncomeData] = useState([]);

  const fetchStatus = useCallback(() => {
    const mainAPI = apiList.dashboard + '/month/status';
    let apiURL = '';

    if (branchID) {
      apiURL = mainAPI + '?id=' + branchID;
    } else {
      apiURL = mainAPI;
    }

    callGet(apiURL).then((res) => {
      res?.status && setStatusData(res.data);
    });
  }, [branchID]);

  const fetchIncome = useCallback(() => {
    const mainAPI = apiList.dashboard + '/month/income';
    let apiURL = '';

    if (branchID) {
      apiURL = mainAPI + '?id=' + branchID;
    } else {
      apiURL = mainAPI;
    }

    callGet(apiURL).then((res) => {
      res?.status && setIncomeData(res.data);
    });
  }, [branchID]);

  useEffect(() => {
    fetchStatus();
    fetchIncome();
  }, [fetchStatus, fetchIncome]);

  const getStatusData = () => {
    if (statusData?.length > 0) {
      const statusMonths = [...new Set(statusData.map((item) => item.month))];
      const statuses = [...new Set(statusData.map((item) => item.status))];

      const statusDataset = statuses.map((status) => {
        return {
          label: status,
          data: statusMonths.map((month) => {
            const total = statusData
              .filter((item) => item.month === month && item.status === status)
              .reduce((acc, item) => acc + item.totalOrders, 0);
            return total;
          }),
          backgroundColor:
            status === 'Ирсэн'
              ? '#6c30ed'
              : status === 'Ирээгүй'
              ? '#ffb84d'
              : '#f44336',
          borderRadius: 18,
          barThickness: 10,
        };
      });

      return {
        labels: statusMonths,
        datasets: statusDataset,
      };
    }
  };

  const getIncomeData = () => {
    if (incomeData?.length > 0) {
      const labels = incomeData.map((item) => item.name);
      const data = incomeData.map((item) => item.value);

      return {
        labels,
        datasets: [
          {
            label: 'Орлого',
            data,
            backgroundColor: '#6c30ed',
            borderRadius: 18,
            barThickness: 10,
          },
        ],
      };
    }
  };

  return (
    <div className='grid grid-cols-1 xl:grid-cols-2 gap-6'>
      <div className='bg-white border-2 border-dark_grey rounded-3xl p-4.5'>
        <span className='flex justify-between text-sm mb-4'>
          <b className='font-semibold'>Захиалгын байдал (Төлөвөөр)</b>
          <p className='font-light'>(7 хоногоор)</p>
        </span>

        <StackedBarChart data={getStatusData()} />
      </div>

      <div className='bg-white border-2 border-dark_grey rounded-3xl p-4.5'>
        <span className='flex justify-between text-sm mb-4'>
          <b className='font-semibold'>Орлого</b>
          <p className='font-light'>(7 хоногоор)</p>
        </span>

        <BarChart data={getIncomeData()} />
      </div>
    </div>
  );
};

export default StatusAndIncome;
