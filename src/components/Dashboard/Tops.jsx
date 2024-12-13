import { useCallback, useEffect, useState } from 'react';
import moment from 'moment';
import { v4 as uuid } from 'uuid';
import { formatAmount } from '@/lib/helper';
import { dateFormats } from '@/lib/constants';
import { Select } from '@/ui';
import { apiList, callGet } from '@/axios/api';

const Tops = ({ branchID }) => {
  const [lastMonth, setLastMonth] = useState(1);
  const [subtractDate, setSubtractDate] = useState(subtractDateFormatter(1));

  const [curFrequency, setCurFrequency] = useState([]);
  const [curIncome, setCurIncome] = useState([]);
  const [serFrequency, setSerFrequency] = useState([]);
  const [serIncome, setSerIncome] = useState([]);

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
    fetchData('/customer/frequency', setCurFrequency);
    fetchData('/customer/income', setCurIncome);
    fetchData('/service/income', setSerFrequency);
    fetchData('/service/income', setSerIncome);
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

  const handleChange = (selected) => {
    const { value } = selected;
    setLastMonth(value);

    const subtractMonth = subtractDateFormatter(value);
    setSubtractDate(subtractMonth);
  };

  return (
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

      <ul className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4.5'>
        <li className='h-fit bg-white border-2 border-dark_grey rounded-3xl p-4.5'>
          <span className='flex justify-between text-sm mb-3'>
            <b className='font-semibold'>Топ 10 үйлчлүүлэгч</b>

            <p className='font-light'>(Давтамжаар)</p>
          </span>

          <ul className='flex flex-col gap-2'>
            {curFrequency?.length > 0 &&
              curFrequency.map((frequency, idx) => (
                <li
                  key={uuid()}
                  className={[
                    'flex justify-between items-center gap-2 text-sm',
                    curFrequency.length !== idx + 1
                      ? 'border-b border-b-primary pb-2'
                      : '',
                  ].join(' ')}
                >
                  {frequency.name}
                  <b className='font-semibold'>{frequency.value}</b>
                </li>
              ))}
          </ul>
        </li>

        <li className='h-fit bg-white border-2 border-dark_grey rounded-3xl p-4.5'>
          <span className='flex justify-between text-sm mb-3'>
            <b className='font-semibold'>Топ 10 үйлчлүүлэгч</b>

            <p className='font-light'>(Орлогоор)</p>
          </span>

          <ul className='flex flex-col gap-2'>
            {curIncome?.length > 0 &&
              curIncome.map((income, idx) => (
                <li
                  key={uuid()}
                  className={[
                    'flex justify-between items-center gap-2 text-sm',
                    curIncome.length !== idx + 1
                      ? 'border-b border-b-primary pb-2'
                      : '',
                  ].join(' ')}
                >
                  <p className='w-24 truncate'>{income.name}</p>

                  <b className='font-semibold'>
                    {formatAmount(income.value).formatted}
                  </b>
                </li>
              ))}
          </ul>
        </li>

        <li className='h-fit bg-white border-2 border-dark_grey rounded-3xl p-4.5'>
          <span className='flex justify-between text-sm mb-3'>
            <b className='font-semibold'>Топ 5 үйлчилгээ</b>

            <p className='font-light'>(Давтамжаар)</p>
          </span>

          <ul className='flex flex-col gap-2'>
            {serFrequency?.length > 0 &&
              serFrequency.map((frequency, idx) => (
                <li
                  key={uuid()}
                  className={[
                    'flex justify-between items-center gap-2 text-sm',
                    serFrequency.length !== idx + 1
                      ? 'border-b border-b-primary pb-2'
                      : '',
                  ].join(' ')}
                >
                  <p className='w-28 truncate'>{frequency.name}</p>

                  <b className='font-semibold'>{frequency.value}</b>
                </li>
              ))}
          </ul>
        </li>

        <li className='h-fit bg-white border-2 border-dark_grey rounded-3xl p-4.5'>
          <span className='flex justify-between text-sm mb-3'>
            <b className='font-semibold'>Топ 5 үйлчилгээ</b>

            <p className='font-light'>(Орлогоор)</p>
          </span>

          <ul className='flex flex-col gap-2'>
            {serIncome?.length > 0 &&
              serIncome.map((income, idx) => (
                <li
                  key={uuid()}
                  className={[
                    'flex justify-between items-center gap-2 text-sm',
                    serIncome.length !== idx + 1
                      ? 'border-b border-b-primary pb-2'
                      : '',
                  ].join(' ')}
                >
                  <p className='w-28 truncate'>{income.name}</p>

                  <b className='font-semibold'>
                    {formatAmount(income.value).formatted}
                  </b>
                </li>
              ))}
          </ul>
        </li>
      </ul>
    </div>
  );
};

export default Tops;
