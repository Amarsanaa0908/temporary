'use client';

import { useCallback, useEffect, useState } from 'react';
import { TbCirclePlus } from 'react-icons/tb';
import moment from 'moment';
import {
  dateFormats,
  PLANBY_DEFAULT_SIZE,
  USER_ROLES,
  USER_STATUS,
} from '@/lib/constants';
import {
  generatePlanbyWeeks,
  getOrderCalenderAPI,
  weekToMGL,
} from '@/lib/helper';
import { getUserRole } from '@/lib/auth';
import { Calendar, Modal, Photo, Select } from '@/ui';
import { ChevronArrow } from '@/utils/icons';
import Box from '@/utils/Box';
import { apiList, callGet } from '@/axios/api';
import { useMainContext } from '@/context/MainContext';
import AdminLayout from '@/layouts/AdminLayout';
import ActionDrawer from '@/components/Modals/Order/ActionDrawer';
import FilterPopover from '@/components/Order/FilterPopover';
import CalendarMode from '@/components/Order/CalendarMode';
import TableMode from '@/components/Order/TableMode';
import AddMemo from '@/components/Modals/Order/AddMemo';

const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE;

const Order = ({ title }) => {
  const { userStatus } = useMainContext();
  const IS_CEO = getUserRole() === USER_ROLES.individual;

  const TIME_FILTER_DAY = '1day';
  const TIME_FILTER_MONTH = '1month';

  const [ceoWeeks, setCeoWeeks] = useState({});
  const [ceoIntervals, setCeoIntervals] = useState({});
  const [ceoChosenWeek, setCeoChosenWeek] = useState('1');

  const [timeFilter, setTimeFilter] = useState(TIME_FILTER_DAY);
  const [filterEmployees, setFilterEmployees] = useState([]);
  const [filterService, setFilterService] = useState('');

  const [employees, setEmployees] = useState([]);
  const [orders, setOrders] = useState([]);

  const [planbySize, setPlanbySize] = useState(PLANBY_DEFAULT_SIZE);
  const [startDate, setStartDate] = useState(moment());
  const [selectMonth, setSelectMonth] = useState(
    moment().format(dateFormats.WITHOUT_TIME)
  );

  const [openAction, setOpenAction] = useState(false);

  const [orderID, setOrderID] = useState('');
  const [memoType, setMemoType] = useState('');
  const [openMemo, setOpenMemo] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [onCalendar, setOnCalendar] = useState(true);

  const getDatas = useCallback(async () => {
    if (IS_CEO || onCalendar) {
      let employeeAPI = `${apiList.employee}/list?sort=nickname&filters=[["active","true"]`;

      if (filterEmployees.length > 0) {
        const checked = filterEmployees.map((item) => `"${item}"`);

        employeeAPI = employeeAPI + `,["id","IN",[${checked}]]`;
      }

      const allEmployees = await callGet(`${employeeAPI}]`).then(
        (res) => res.items
      );

      setEmployees(allEmployees);
    }

    if (onCalendar) {
      const formattedDate = IS_CEO
        ? moment(startDate).format('YYYY-MM')
        : moment(startDate).format(dateFormats.WITHOUT_TIME);

      let orderAPI;

      if (IS_CEO) {
        orderAPI = getOrderCalenderAPI({
          defaultFilter: `["sinceMonth","LIKE","${formattedDate}"],["statusCode","IN",["ORDER_STATUS_ACTIVE","ORDER_STATUS_DONE"]]`,
          subFilter: `&isCalendar=1`,
          filterService,
        });
      } else {
        orderAPI = getOrderCalenderAPI({
          defaultFilter: `["sinceMonth","${formattedDate}"],["statusCode","IN",["ORDER_STATUS_ACTIVE","ORDER_STATUS_DONE"]]`,
          subFilter: `&isCalendar=1&sinceMonth=${formattedDate}`,
          filterEmployees,
          filterService,
        });
      }

      const allOrders = await callGet(orderAPI).then((res) => res?.items);
      setOrders(allOrders);
    }

    setIsLoading(false);
  }, [IS_CEO, onCalendar, startDate, filterEmployees, filterService]);

  useEffect(() => {
    getDatas();
  }, [isLoading, getDatas]);

  const setCeoCurrentWeek = useCallback(() => {
    const { weeks, intervals } = generatePlanbyWeeks(moment());
    const TODAY = String(moment().date()).padStart(2, '0');

    Object.keys(weeks).forEach(
      (week) => weeks[week].includes(TODAY) && setCeoChosenWeek(week)
    );

    setCeoWeeks(weeks);
    setCeoIntervals(intervals);
  }, []);

  useEffect(() => {
    setCeoCurrentWeek();
  }, [setCeoCurrentWeek]);

  const addOnclick = () => {
    if (userStatus === USER_STATUS.inactive) {
      Modal.warning({
        width: 520,
        title: 'Таны үйлчилгээний эрхийг хаасан байна',
        content: `Та info@timex.mn имэйл хаягт имэйл илгээж эсвэл ${CONTACT_PHONE} утасны дугаарт хандан лавлана уу.`,
        yesText: 'Ойлголоо',
        hideNoButton: true,
        yesOnClick: Modal.hide,
      });
    } else {
      setOpenAction(true);
    }
  };

  const getCalendarLabel = () => {
    let label = moment(selectMonth).format('YYYY, M-р сар');

    if (!IS_CEO && timeFilter === TIME_FILTER_DAY) {
      label =
        moment(startDate).format('M-р сарын D') +
        ` (${weekToMGL({
          day: moment(startDate).format('dddd'),
        })})`;
    }

    return label;
  };

  const calendarOnChange = (date) => {
    setIsLoading(true);

    setStartDate(date);
    setSelectMonth(date);

    /* ======== CEO ======================================== */
    const { weeks, intervals } = generatePlanbyWeeks(date);

    setCeoChosenWeek('1');
    setCeoWeeks(weeks);
    setCeoIntervals(intervals);
    /* ===================================================== */
  };

  const changeDateBy = (amount, unit) => {
    const newDate = moment(startDate).add(amount, unit);

    setStartDate(newDate);
    setSelectMonth(newDate);
    setIsLoading(true);
  };

  const nextDateOnClick = () =>
    changeDateBy(1, timeFilter === TIME_FILTER_DAY ? 'day' : 'month');

  const prevDateOnClick = () =>
    changeDateBy(-1, timeFilter === TIME_FILTER_DAY ? 'day' : 'month');

  const timeFilterOnChange = (value) => {
    if (value === TIME_FILTER_MONTH) {
      setTimeFilter(value);
    } else {
      setIsLoading(true);

      setStartDate(moment().format(dateFormats.WITH_TIME));
      setTimeFilter(value);
    }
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
    setOrderID(id);
    setMemoType(type);

    setOpenMemo(true);
  };

  const closeMemoModal = () => {
    setOrderID('');
    setOpenMemo(false);
  };

  return (
    <AdminLayout>
      <Box
        title={title}
        subtitle={`Бүх ${IS_CEO ? '' : 'ажилтны'} захиалгууд`}
        noBodyPadding
      >
        <ActionDrawer
          open={openAction}
          isLoading={isLoading}
          employees={employees}
          setIsLoading={setIsLoading}
          onClose={() => setOpenAction(false)}
        />

        <AddMemo
          orderID={orderID}
          type={memoType}
          open={openMemo}
          setIsLoading={setIsLoading}
          onClose={closeMemoModal}
        />

        <div className='flex flex-col-reverse xl:flex-row justify-between gap-4.5 px-4.5 my-4.5'>
          <div className='flex gap-3 mx-auto lg:mx-0'>
            {IS_CEO || (
              <button
                className='normal_btn group rounded-xl px-[6px]'
                onClick={prevDateOnClick}
              >
                <ChevronArrow
                  styles='stroke-dark group-hover:stroke-primary'
                  rotate='left'
                />
              </button>
            )}

            <Calendar
              label={getCalendarLabel()}
              value={timeFilter === TIME_FILTER_MONTH ? selectMonth : startDate}
              leftPlacement={IS_CEO}
              onlyMonth={IS_CEO || timeFilter === TIME_FILTER_MONTH}
              labelWidth={(IS_CEO || timeFilter === TIME_FILTER_MONTH) && 142}
              labelRound={IS_CEO ? 8 : 12}
              onChange={calendarOnChange}
              nowOnClick={setCeoCurrentWeek}
            />

            {IS_CEO || (
              <button
                className='normal_btn group rounded-xl px-[6px]'
                onClick={nextDateOnClick}
              >
                <ChevronArrow styles='stroke-dark group-hover:stroke-primary' />
              </button>
            )}

            {IS_CEO && timeFilter === TIME_FILTER_DAY && (
              <Select
                options={Object.keys(ceoWeeks).map((week) => ({
                  label: ceoIntervals[week],
                  value: week,
                }))}
                value={ceoChosenWeek}
                widthFit
                onChange={(sel) => setCeoChosenWeek(sel.value)}
              />
            )}
          </div>

          <div className='flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-4.5'>
            <span className='flex gap-3'>
              {onCalendar && (
                <Select
                  options={[
                    {
                      label: IS_CEO ? '7 хоногоор' : 'Өдрөөр',
                      value: TIME_FILTER_DAY,
                    },
                    {
                      label: 'Сараар',
                      value: TIME_FILTER_MONTH,
                    },
                  ]}
                  value={timeFilter}
                  onChange={(selected) => timeFilterOnChange(selected.value)}
                />
              )}

              {(IS_CEO || (onCalendar && timeFilter === TIME_FILTER_DAY)) && (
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
                      value: PLANBY_DEFAULT_SIZE,
                    },
                    {
                      label: 'Том',
                      value: 6800,
                    },
                  ]}
                  value={planbySize}
                  onChange={(selected) => setPlanbySize(selected.value)}
                />
              )}
            </span>

            <div className='flex justify-between gap-4.5'>
              {IS_CEO || (
                <span className='flex gap-2'>
                  <button
                    className={[
                      'normal_btn min-w-8 px-1',
                      onCalendar ? 'outline-primary/60' : '',
                    ].join(' ')}
                    onClick={() => switchModeOnClick('calendar')}
                  >
                    <Photo
                      className='w-5 h-5'
                      image='/images/grid_outline.svg'
                      noIMG_URL
                    />
                  </button>

                  <button
                    className={[
                      'normal_btn min-w-8 px-1',
                      onCalendar ? '' : 'outline-primary/60',
                    ].join(' ')}
                    onClick={() => switchModeOnClick('table')}
                  >
                    <Photo
                      className='w-5 h-5'
                      image='/images/list_outline.svg'
                      noIMG_URL
                    />
                  </button>
                </span>
              )}

              <span className='flex flex-wrap gap-2'>
                <FilterPopover
                  isCEO={IS_CEO}
                  filterService={filterService}
                  hideService={timeFilter === TIME_FILTER_MONTH}
                  setFilterEmployees={setFilterEmployees}
                  setFilterService={setFilterService}
                  setIsLoading={setIsLoading}
                />

                <button
                  className='gap-1 px-[6px]'
                  onClick={addOnclick}
                >
                  <TbCirclePlus size={20} />
                  Захиалга нэмэх
                </button>
              </span>
            </div>
          </div>
        </div>

        {onCalendar ? (
          <CalendarMode
            isCEO={IS_CEO}
            isLoading={isLoading}
            isByWeek={timeFilter === TIME_FILTER_DAY}
            planbySize={planbySize}
            selectMonth={selectMonth}
            ceoChosenWeek={ceoChosenWeek}
            employees={employees}
            orders={orders}
            startDate={startDate}
            timeFilter={timeFilter}
            filterEmployees={filterEmployees}
            setIsLoading={setIsLoading}
            showMemoModal={showMemoModal}
          />
        ) : (
          <div className='px-4.5 pb-4.5'>
            <TableMode
              isLoading={isLoading}
              startDate={startDate}
              filterEmployees={filterEmployees}
              filterService={filterService}
              showMemoModal={showMemoModal}
            />
          </div>
        )}
      </Box>
    </AdminLayout>
  );
};

export default Order;
