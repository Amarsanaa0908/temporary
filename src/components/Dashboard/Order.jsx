import { useCallback, useEffect, useState } from 'react';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { Select } from '@/ui';
import { apiList, callGet } from '@/axios/api';
import BarChart from '../Charts/BarChart';

const Order = ({ branchID, lastMonth, setLastMonth }) => {
  const [subtractDate, setSubtractDate] = useState(subtractDateFormatter(1));

  const [byDay, setByDay] = useState([]);
  const [averageWeek, setAverageWeek] = useState([]);
  const [averageHour, setAverageHour] = useState([]);

  const fetchData = useCallback(
    (endPoint, setState) => {
      const mainAPI = apiList.dashboard + endPoint;
      let apiURL = '';

      if (branchID && lastMonth) {
        apiURL = mainAPI + '?id=' + branchID + '&dateType=' + lastMonth;
      } else if (branchID && !lastMonth) {
        apiURL = mainAPI + '?id=' + branchID;
      } else if (!branchID && lastMonth) {
        apiURL = mainAPI + '?dateType=' + lastMonth;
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
    fetchData('/order/day', setByDay);
    fetchData('/order/avg/week', setAverageWeek);
    fetchData('/order/avg/hour', setAverageHour);
  }, [fetchData]);

  function subtractDateFormatter(month) {
    const date = moment()
      .subtract(month, 'months')
      .format(dateFormats.WITHOUT_TIME);

    const res = moment(new Date(date))
      .add(1, 'days')
      .format(dateFormats.WITHOUT_TIME);

    return res;
  }

  const getChartData = (_data) => {
    if (_data?.length > 0) {
      const labels = _data.map((item) => item.name);
      const data = _data.map((item) => item.value);

      return {
        labels,
        datasets: [
          {
            label: '',
            data,
            backgroundColor: '#6c30ed',
            borderRadius: 18,
            barThickness: 10,
          },
        ],
      };
    }
  };

  const handleChange = (selected) => {
    const { value } = selected;
    setLastMonth(value);

    const subtractMonth = subtractDateFormatter(value);
    setSubtractDate(subtractMonth);
  };

  return (
    <div className='flex flex-col gap-4.5'>
      <div>
        <span className='flex items-center gap-2 mb-2'>
          <Select
            value={lastMonth}
            options={[
              { value: 1, label: 'Сүүлийн 1 сар' },
              { value: 3, label: 'Сүүлийн 3 сар' },
              { value: 6, label: 'Сүүлийн 6 сар' },
              { value: 12, label: 'Сүүлийн 1 жил' },
            ]}
            widthFit
            onChange={handleChange}
          />

          <b className='text-sm font-medium'>
            {subtractDate} ~ {moment().format(dateFormats.WITHOUT_TIME)}
          </b>
        </span>

        <div className='bg-white border-2 border-dark_grey rounded-3xl p-4.5'>
          <span className='flex justify-between text-sm mb-4'>
            <b className='font-semibold'>Захиалга</b>

            <p className='font-light'>(7 хоногоор)</p>
          </span>

          <BarChart
            height={60}
            data={getChartData(byDay)}
            noLegend
          />
        </div>
      </div>

      <div className='grid grid-cols-1 xl:grid-cols-2 gap-6'>
        <div className='bg-white border-2 border-dark_grey rounded-3xl p-4.5'>
          <span className='flex justify-between text-sm mb-4'>
            <b className='font-semibold'>Захиалгын дундаж</b>

            <p className='font-light'>(Гарагаар)</p>
          </span>

          <BarChart
            data={getChartData(averageWeek)}
            noLegend
          />
        </div>

        <div className='bg-white border-2 border-dark_grey rounded-3xl p-4.5'>
          <span className='flex justify-between text-sm mb-4'>
            <b className='font-semibold'>Захиалгын дундаж</b>

            <p className='font-light'>(Цагаар)</p>
          </span>

          <BarChart
            data={getChartData(averageHour)}
            noLegend
          />
        </div>
      </div>
    </div>
  );
};

export default Order;
