import { useEffect, useMemo, useState } from 'react';
import moment from 'moment';
import { weekToMGL } from '@/lib/helper';
import { Photo, Table } from '@/ui';
import { apiList, callGet } from '@/axios/api';

const TempTable = ({ isLoading, selectMonth, timeFilter, filterEmployees }) => {
  const [dataByMonth, setDataByMonth] = useState([]);

  useEffect(() => {
    if (timeFilter === '1month') {
      const _selectMonth = moment(selectMonth).format('YYYY-MM');

      let mainAPI = `${apiList.order}/by/day`;

      const filterMonthAPI = `["month","${_selectMonth}"]`;
      const filterEmpAPI =
        filterEmployees?.length > 0
          ? `,["employeeId","IN",[${filterEmployees.map(
              (item) => `"${item}"`
            )}]]`
          : '';

      if (filterEmployees?.length > 0) {
        mainAPI = mainAPI + '?filters=[' + filterMonthAPI + filterEmpAPI + ']';
      } else {
        mainAPI = mainAPI + '?filters=[' + filterMonthAPI + ']';
      }

      callGet(mainAPI).then((res) => {
        if (res?.items) {
          setDataByMonth(res.items);
        }
      });
    }
  }, [selectMonth, timeFilter, filterEmployees]);

  // Generate an array of days in the current month
  const daysArray = useMemo(() => {
    const year = moment(selectMonth).year();
    const month = moment(selectMonth).month();
    const daysInMonth = moment(selectMonth).daysInMonth();

    return Array.from({ length: daysInMonth }, (_, i) =>
      moment({ year, month, day: i + 1 }).format('YYYY-MM-DD')
    );
  }, [selectMonth]);

  // Group data by nickname and day (memoize it to avoid unnecessary recalculations)
  const groupedData = useMemo(() => {
    return dataByMonth.reduce((acc, { day, cnt, nickname }) => {
      if (!acc[nickname]) {
        acc[nickname] = {};
      }

      const dayNumber = day.split('-').pop(); // Extract day (DD)

      acc[nickname][dayNumber] = (acc[nickname][dayNumber] || 0) + cnt;

      return acc;
    }, {});
  }, [dataByMonth]);

  // Prepare table data (memoized to prevent unnecessary recalculations)
  const tableData = useMemo(() => {
    return Object.entries(groupedData).map(([nickname, counts]) => ({
      nickname,
      profileImg:
        dataByMonth.find((item) => item.nickname === nickname)?.profileImg ||
        '', // Handle image
      ...daysArray.reduce((acc, day) => {
        const dayNumber = day.split('-').pop();
        acc[dayNumber] = counts[dayNumber] || '-';
        return acc;
      }, {}),
    }));
  }, [groupedData, daysArray]);

  // Define columns dynamically (memoized to prevent unnecessary recalculations)
  const columns = useMemo(
    () => [
      {
        accessorKey: 'nickname',
        header: 'Ажилтан',
        shownSort: false,
        cell: ({ row: { original: rowData } }) => (
          <div className='flex items-center gap-3'>
            <Photo
              width={32}
              height={32}
              image={rowData?.profileImg}
              defaultImage='/images/default_avatar.svg'
              rounded
            />

            <div>
              <b className='font-semibold'>{rowData?.nickname}</b>
            </div>
          </div>
        ),
      },
      ...daysArray.map((day) => ({
        accessorKey: day.split('-').pop(), // Extract day number from date
        header: () => {
          const isToday = moment().isSame(day, 'day');

          return (
            <p
              className={[
                'text-sm',
                isToday
                  ? 'bg-primary text-white font-medium rounded-full px-2'
                  : '',
              ].join(' ')}
            >
              {moment(day).date() +
                ' ' +
                weekToMGL({ day: moment(day).format('dddd'), isShort: true })}
            </p>
          );
        },
        shownSort: false,
        cell: ({ getValue }) => <center>{getValue()}</center>,
      })),
    ],
    [daysArray]
  );

  return (
    <Table
      data={tableData}
      columns={columns}
      loading={isLoading}
      noParams
      noFilter
      noPagination
    />
  );
};

export default TempTable;
