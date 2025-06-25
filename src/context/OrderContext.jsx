'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import moment from 'moment';
import { dateFormats, PLANBY_DEFAULT_SIZE, USER_ROLES } from '@/lib/constants';
import { getOrderCalenderAPI } from '@/lib/helper';
import { getUserRole } from '@/lib/auth';
import { apiList, callGet } from '@/axios/api';
import ActionDrawer from '@/components/Modals/Order/ActionDrawer';
import CancelingDrawer from '@/components/Modals/Order/CancelingDrawer';

const OrderContext = createContext();

const TIME_FILTER_DAY = '1day';
const TIME_FILTER_MONTH = '1month';

const PLANBY_SIZE_OPTIONS = [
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
];

export const OrderProvider = ({ children }) => {
  const IS_CEO = getUserRole() === USER_ROLES.individual;

  const [isLoading, setIsLoading] = useState(true);
  const [dndPending, setDndPending] = useState(true);
  const [employees, setEmployees] = useState([]);
  const [orders, setOrders] = useState([]);

  const [orderID, setOrderID] = useState('');
  const [planbyCellData, setPlanbyCellData] = useState();
  const [openDetail, setOpenDetail] = useState(false);
  const [openAction, setOpenAction] = useState(false);
  const [openCancel, setOpenCancel] = useState(false);

  const [selectedMonth, setSelectedMonth] = useState(
    moment().format(dateFormats.WITHOUT_TIME)
  );
  const [timeFilter, setTimeFilter] = useState(TIME_FILTER_DAY);
  const [planbySize, setPlanbySize] = useState(PLANBY_DEFAULT_SIZE);
  const [onCalendar, setOnCalendar] = useState(true);
  const [filterEmployees, setFilterEmployees] = useState([]);
  const [filterService, setFilterService] = useState('');

  const fetchEmployees = async () => {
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
  };

  const fetchOrders = useCallback(async () => {
    await fetchEmployees();

    if (onCalendar) {
      let formattedDate = moment(selectedMonth).format('YYYY-MM');
      let orderAPI;

      if (IS_CEO) {
        orderAPI = getOrderCalenderAPI({
          defaultFilter: `["sinceMonth","LIKE","${formattedDate}"],["statusCode","IN",["ORDER_STATUS_WAITING","ORDER_STATUS_ACTIVE","ORDER_STATUS_DONE"]]`,
          subFilter: `&isCalendar=1`,
          filterService,
        });
      } else {
        formattedDate = moment(selectedMonth).format(dateFormats.WITHOUT_TIME);

        orderAPI = getOrderCalenderAPI({
          defaultFilter: `["sinceMonth","${formattedDate}"],["statusCode","IN",["ORDER_STATUS_ACTIVE","ORDER_STATUS_DONE"]]`,
          subFilter: `&isCalendar=1&sinceMonth=${formattedDate}`,
          filterEmployees,
          filterService,
        });
      }

      const allOrders = await callGet(orderAPI).then((res) => res?.items);
      setOrders(allOrders);

      setIsLoading(false);
      setDndPending(false);
    }
  }, [
    isLoading,
    dndPending,
    IS_CEO,
    onCalendar,
    selectedMonth,
    filterEmployees,
    filterService,
  ]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  function handleVisibleActionDrawer(id) {
    if (id) {
      id === 'add' ? setOrderID('') : setOrderID(id);
      setOpenAction(true);
    } else {
      setPlanbyCellData();
      setOpenAction(false);
    }
  }

  function handleVisibleDetailDrawer(id) {
    if (id) {
      setOrderID(id);
      setOpenDetail(true);
    } else {
      setOrderID('');
      setOpenDetail(false);
    }
  }

  function handleVisibleCancelDrawer(id) {
    if (id) {
      setOrderID(id);
      setOpenCancel(true);
    } else {
      setOpenCancel(false);
    }
  }

  return (
    <OrderContext.Provider
      value={{
        constants: {
          timeDayLabel: TIME_FILTER_DAY,
          timeMonthLabel: TIME_FILTER_MONTH,
          planbySizeOptions: PLANBY_SIZE_OPTIONS,
        },
        states: {
          isCEO: IS_CEO,
          isLoading,
          dndPending,
          employees,
          orders,
          orderID,
          planbyCellData,
          openDetail,
          openAction,
          openCancel,
          selectedMonth,
          timeFilter,
          planbySize,
          onCalendar,
          filterEmployees,
          filterService,
        },
        setters: {
          setIsLoading,
          setDndPending,
          setOrderID,
          setPlanbyCellData,
          setSelectedMonth,
          setTimeFilter,
          setPlanbySize,
          setOnCalendar,
          setFilterEmployees,
          setFilterService,
        },
        handlers: {
          handleVisibleActionDrawer,
          handleVisibleDetailDrawer,
          handleVisibleCancelDrawer,
        },
      }}
    >
      {children}

      <ActionDrawer
        isLoading={isLoading}
        employees={employees}
        orderID={orderID}
        open={openAction}
        planbyCellData={planbyCellData}
        setIsLoading={setIsLoading}
        onClose={handleVisibleActionDrawer}
      />

      <CancelingDrawer
        orderID={orderID}
        open={openCancel}
        setIsLoading={setIsLoading}
        onClose={handleVisibleCancelDrawer}
      />
    </OrderContext.Provider>
  );
};

export const useOrderContext = () => useContext(OrderContext);
