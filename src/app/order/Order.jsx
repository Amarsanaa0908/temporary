'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { TbCirclePlus } from 'react-icons/tb';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { getUserStatus } from '@/lib/auth';
import { getOrderCalenderAPI, weekToMGL } from '@/lib/helper';
import { useAlert } from '@/context/AlertContext';
import { Calendar, Photo, Popover, Select } from '@/ui';
import { ChevronArrow } from '@/utils/icons';
import Box from '@/utils/Box';
import { apiList, callGet } from '@/axios/api';
import AdminLayout from '@/layouts/AdminLayout';
import CreateDrawer from '@/components/Modals/Order/CreateDrawer';
import PopoverFilter from '@/components/Order/PopoverFilter';
import CalendarMode from '@/components/Order/CalendarMode';
import TableMode from '@/components/Order/TableMode';

const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE;

const Order = ({ title }) => {
  const { showAlert, hideAlert } = useAlert();

  const USER_STATUS = getUserStatus();

  const TIME_FILTER_DAY = '1day';
  const TIME_FILTER_MONTH = '1month';

  const [timeFilter, setTimeFilter] = useState(TIME_FILTER_DAY);
  const [filterEmployees, setFilterEmployees] = useState([]);
  const [filterService, setFilterService] = useState('');

  const [employees, setEmployees] = useState([]);
  const [orders, setOrders] = useState([]);
  const [orderID, setOrderID] = useState('');
  const [memoType, setMemoType] = useState('');

  const [calendarSize, setCalendarSize] = useState(4200);
  const [startDate, setStartDate] = useState(moment());
  const [selectMonth, setSelectMonth] = useState(
    moment().format(dateFormats.WITHOUT_TIME)
  );

  const [openCreate, setOpenCreate] = useState(false);
  const [openMemo, setOpenMemo] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isCanceling, setIsCanceling] = useState(false);
  const [onCalendar, setOnCalendar] = useState(true);

  employees.push({ id: 'empty', nickname: 'Ажилтан нэмэх' });

  const employeesData = useMemo(() => employees, [employees]);
  const ordersData = useMemo(() => orders, [orders]);

  const getDatas = useCallback(async () => {
    const formattedDate = moment(startDate).format(dateFormats.WITHOUT_TIME);
    const orderAPI = getOrderCalenderAPI({
      defaultFilter: `["sinceMonth","${formattedDate}"],["statusCode","IN",["ORDER_STATUS_ACTIVE","ORDER_STATUS_DONE"]]`,
      subFilter: `&isCalendar=1&sinceMonth=${formattedDate}`,
      filterEmployees,
      filterService,
    });

    let employeeAPI = `${apiList.employee}/list?sort=nickname&filters=[["active","true"]`;

    if (filterEmployees.length > 0) {
      const checked = filterEmployees.map((item) => '"' + item + '"');

      employeeAPI = employeeAPI + `,["id","IN",[${checked}]]`;
    }

    if (isLoading && onCalendar) {
      const allEmployees = await callGet(employeeAPI + ']').then(
        (res) => res.items
      );
      const allOrders = await callGet(orderAPI).then((res) => res?.items);

      setEmployees(allEmployees);
      setOrders(allOrders);
    }

    setIsLoading(false);
  }, [isLoading, onCalendar, startDate, filterEmployees, filterService]);

  useEffect(() => {
    getDatas();
  }, [getDatas]);

  const createOnclick = () => {
    if (USER_STATUS === 'STATUS_INACTIVE') {
      showAlert({
        title: 'Таны үйлчилгээний эрхийг хаасан байна.',
        content: `Та info@timex.mn имэйл хаягт имэйл илгээж эсвэл ${CONTACT_PHONE} утасны дугаарт хандан лавлана уу`,
        yesText: 'Ойлголоо',
        hiddenNoButton: true,
        onYes: () => hideAlert(),
      });
    } else {
      setOpenCreate(true);
    }
  };

  const nextDateOnClick = () => {
    if (timeFilter === TIME_FILTER_DAY) {
      onCalendar && setIsLoading(true);

      const nextDate = moment(startDate).add(1, 'day');

      setStartDate(nextDate);
    } else if (timeFilter === TIME_FILTER_MONTH) {
      const nextDate = moment(selectMonth).add(1, 'month').format('YYYY-MM');

      setSelectMonth(nextDate);
    }
  };

  const prevDateOnClick = () => {
    if (timeFilter === TIME_FILTER_DAY) {
      onCalendar && setIsLoading(true);

      const prevDate = moment(startDate).subtract(1, 'day');

      setStartDate(prevDate);
    } else if (timeFilter === TIME_FILTER_MONTH) {
      const prevDate = moment(selectMonth)
        .subtract(1, 'month')
        .format('YYYY-MM');

      setSelectMonth(prevDate);
    }
  };

  const timeFilterOnChange = (value) => {
    if (value === TIME_FILTER_MONTH) {
      setTimeFilter(value);
    } else {
      setIsLoading(true);

      setStartDate(moment().format(dateFormats.WITH_TIME));
      setTimeFilter(value);
    }
  };

  const calendarOnChange = (date) => {
    setIsLoading(true);

    setStartDate(date);
    setSelectMonth(date);
  };

  const switchModeOnClick = (mode) => {
    if (mode === 'calendar') {
      setIsLoading(true);
      setOnCalendar(true);
    } else if (mode === 'table') {
      setTimeFilter(TIME_FILTER_DAY);
      setOnCalendar(false);
    }
  };

  const showMemoModal = (id, type) => {
    closeCreateDrawer();

    setOrderID(id);
    setMemoType(type);

    setOpenMemo(true);
  };

  const showCreateDrawer = (id) => {
    setOrderID(id);
    setOpenCreate(true);
  };

  const closeCreateDrawer = () => {
    setOrderID('');
    setOpenCreate(false);

    setIsCanceling(false);
  };

  const closeMemoModal = () => {
    setOrderID('');
    setOpenMemo(false);
  };

  return (
    <AdminLayout>
      <Box
        title={title}
        subtitle='Бүх ажилтны захиалгууд'
      >
        <CreateDrawer
          open={openCreate}
          setOpen={setOpenCreate}
        />

        <div className='flex flex-col-reverse xl:flex-row justify-between gap-4.5'>
          <div className='flex gap-3 mx-auto lg:mx-0'>
            <button
              className='normal_btn group rounded-xl px-1'
              onClick={prevDateOnClick}
            >
              <ChevronArrow
                styles='stroke-dark group-hover:stroke-primary'
                rotate='left'
              />
            </button>

            <Popover
              content={
                <button
                  className={[
                    'normal_btn text-dark rounded-xl',
                    timeFilter === TIME_FILTER_MONTH ? 'w-36' : 'w-52',
                  ].join(' ')}
                >
                  {timeFilter === TIME_FILTER_MONTH
                    ? moment(selectMonth).format('YYYY, M-р сар')
                    : moment(startDate).format('M-р сарын D') +
                      ` (${weekToMGL({
                        day: moment(startDate).format('dddd'),
                      })})`}
                </button>
              }
              contentDirection='left'
              topSpace={8}
            >
              <div className='p-4'>
                <Calendar
                  value={
                    timeFilter === TIME_FILTER_MONTH ? selectMonth : startDate
                  }
                  disableDays={timeFilter === TIME_FILTER_MONTH}
                  onChange={calendarOnChange}
                />
              </div>
            </Popover>

            <button
              className='normal_btn group rounded-xl px-1'
              onClick={nextDateOnClick}
            >
              <ChevronArrow styles='stroke-dark group-hover:stroke-primary' />
            </button>
          </div>

          <div className='flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-4.5'>
            <span className='flex gap-3'>
              {onCalendar && timeFilter === TIME_FILTER_DAY && (
                <Select
                  options={[
                    {
                      label: 'Жижиг',
                      value: 1400,
                    },
                    {
                      label: 'Дунд',
                      value: 2800,
                    },
                    {
                      label: 'Энгийн',
                      value: 4200,
                    },
                    {
                      label: 'Том',
                      value: 5600,
                    },
                  ]}
                  value={calendarSize}
                  hiddenClear
                  onChange={(selected) => setCalendarSize(selected.value)}
                />
              )}

              {onCalendar && (
                <Select
                  options={[
                    {
                      label: 'Өдрөөр',
                      value: TIME_FILTER_DAY,
                    },
                    {
                      label: 'Сараар',
                      value: TIME_FILTER_MONTH,
                    },
                  ]}
                  value={timeFilter}
                  hiddenClear
                  onChange={(selected) => timeFilterOnChange(selected.value)}
                />
              )}
            </span>

            <div className='flex justify-between gap-4.5'>
              <span className='flex gap-1'>
                <button
                  className={[
                    'normal_btn min-w-8 px-1',
                    onCalendar ? 'border-primary' : '',
                  ].join(' ')}
                  onClick={() => switchModeOnClick('calendar')}
                >
                  <Photo
                    width={22}
                    image='/images/grid_outline.svg'
                    noIMG_URL
                  />
                </button>

                <button
                  className={[
                    'normal_btn min-w-8 px-1',
                    onCalendar ? '' : 'border-primary',
                  ].join(' ')}
                  onClick={() => switchModeOnClick('table')}
                >
                  <Photo
                    width={22}
                    image='/images/list_outline.svg'
                    noIMG_URL
                  />
                </button>
              </span>

              <span className='flex gap-2'>
                <PopoverFilter
                  filterService={filterService}
                  hideService={timeFilter === TIME_FILTER_MONTH}
                  setFilterEmployees={setFilterEmployees}
                  setFilterService={setFilterService}
                  setIsLoading={setIsLoading}
                />

                <button
                  className='gap-1 px-[6px]'
                  onClick={createOnclick}
                >
                  <TbCirclePlus size={20} />
                  Захиалга нэмэх
                </button>
              </span>
            </div>
          </div>
        </div>

        <div className='mt-4'>
          {onCalendar ? (
            <CalendarMode
              isLoading={isLoading}
              employeesData={employeesData}
              ordersData={ordersData}
              startDate={startDate}
              selectMonth={selectMonth}
              calendarSize={calendarSize}
              timeFilter={timeFilter}
              filterEmployees={filterEmployees}
              setIsLoading={setIsLoading}
              setIsCanceling={setIsCanceling}
              showMemoModal={showMemoModal}
              showCreateDrawer={showCreateDrawer}
            />
          ) : (
            <TableMode
              isLoading={isLoading}
              startDate={startDate}
              filterEmployees={filterEmployees}
              filterService={filterService}
              showMemoModal={showMemoModal}
              showCreateDrawer={showCreateDrawer}
              setIsCanceling={setIsCanceling}
            />
          )}
        </div>
      </Box>
    </AdminLayout>
  );
};

export default Order;
