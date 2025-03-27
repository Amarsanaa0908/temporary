import { apiList, callGet } from '@/axios/api';
import { filterActions } from './constants';
import { getToken } from './auth';
import { Notification } from '@/ui';

const SMALL_MENU_KEY = 'SMALL_MENU';
const TIP_EMPLOYEE_KEY = 'SEE_TIP_ADD_EMPLOYEE';

export const unauthPages = [
  '/',
  '/login',
  '/register',
  '/reset-password',
  '/dan',
  '/welcome-free',
  '/welcome-free/info',
  '/about',
  '/terms',
  '/privacy',
  '/TATAX',
];

export const createUUID = () => {
  return 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0;
    const res = char === 'x' ? random : (random & 0x3) | 0x8;

    return res.toString(16);
  });

  // return crypto.randomUUID();
};

export const checkAuthPage = () => {
  const pathname = window.location.pathname;

  if (getToken() || unauthPages.includes(pathname)) {
    return true;
  } else {
    return false;
  }
};

export const copyClipboard = (value) => {
  navigator.clipboard.writeText(value);
  Notification.success({ title: 'Амжилттай хуулагдлаа' });
};

export const getIfEmpty = (value, enableNull = false) => {
  if (!value || value === 'undefined' || value === 'null') {
    if (enableNull === true) {
      return null;
    } else {
      return value === 0 || value === '0' ? 0 : 'Хоосон';
    }
  } else {
    return value;
  }
};

export const formatAmount = (value, noCurrency) => {
  let res = {
    formatted: '',
    parse: '',
  };

  if (value) {
    const strValue = String(value);
    const digits = strValue.replace(/\D/g, ''); // Remove non-digit characters

    res = {
      formatted:
        digits.replace(/\B(?=(\d{3})+(?!\d))/g, '’') + (noCurrency ? '' : '₮'), // Add commas
      parse: strValue.replace(/’/g, ''), // Remove commas
    };
  }

  return res;
};

export const getSmallMenu = () => {
  return localStorage.getItem(SMALL_MENU_KEY);
};

export const enableSmallMenu = () => {
  localStorage.setItem(SMALL_MENU_KEY, 'YES');
};

export const disableSmallMenu = () => {
  localStorage.removeItem(SMALL_MENU_KEY);
};

export const getTipAddEmployee = () => {
  return localStorage.getItem(TIP_EMPLOYEE_KEY);
};

export const enableTipAddEmployee = () => {
  localStorage.setItem(TIP_EMPLOYEE_KEY, 'YES');
};

export const disableTipAddEmployee = () => {
  localStorage.removeItem(TIP_EMPLOYEE_KEY);
};

export const fetchMenu = async (setMenu) => {
  const res = await callGet(apiList.permissionMenu);

  if (res && res?.items?.length > 0) {
    const isMenu = res.items.filter((item) => item.is_menu);

    let MENU = [];
    let _menu = {};

    isMenu.map((item) => {
      const parentID = item.parent_id;

      if (parentID) {
        if (_menu[parentID]) {
          if (!_menu[parentID].children) {
            _menu[parentID].children = [];

            delete _menu[parentID].link;
          }

          _menu[parentID].children.push(item);
        }
      } else {
        _menu[item.id] = item;
      }
    });

    MENU = Object.values(_menu).sort((a, b) => a.sort_order - b.sort_order);

    setMenu(MENU);
  }
};

export const getParamsTable = ({
  customQuery,
  filterMap,
  sortingCol,
  currentPage,
  pageSize,
  noParams = false,
  noPagination = false,
}) => {
  let query =
    (noParams ? '&' : '?') +
    (noPagination
      ? 'no_paginate=1&is_excel=1'
      : `page=${Number(currentPage) - 1}&size=${pageSize}`);

  let filters = '';
  const filterItems = [];

  if (filterMap.size > 0) {
    filters += '&filters=[';

    Array.from(filterMap).forEach(([key, obj]) => {
      if (
        obj.action === filterActions.CONTAINS ||
        obj.action === filterActions.EQUALS
      ) {
        filterItems.push(`["${key}", "${obj.action}", "${obj.filtering}"]`);
      }

      if (obj.action === filterActions.THAN_EQUAL) {
        const min = obj.filtering && `["${key}", ">=", "${obj.filtering}"]`;
        const max = obj.filteringTo && `["${key}", "<=", "${obj.filteringTo}"]`;

        filterItems.push(min + (min && max && ',') + max);
      }

      if (obj.action === filterActions.IN_RANGE) {
        filterItems.push(
          `["${key}", "${obj.action}", ["${obj.filtering}","${obj.filteringTo} 23:59:59%2B08:00"]]`
        );
      }
    });

    filters += String(filterItems) + ']';
  }

  const sortKey = Object.keys(sortingCol)[0];
  const sortType = sortingCol[sortKey];

  switch (sortType) {
    case 'asc':
      query += `&sort=${sortKey}`;
      break;
    case 'desc':
      query += `&sort=-${sortKey}`;
      break;

    default:
      break;
  }

  query += customQuery && `&${customQuery}`;

  return query + filters;
};

/* ============ CALENDAR API ============================================================ */
export const weekToMGL = ({ day, isShort = false }) => {
  switch (day) {
    case 'Monday':
      return isShort ? 'Да' : 'Даваа';
    case 'Tuesday':
      return isShort ? 'Мя' : 'Мягмар';
    case 'Wednesday':
      return isShort ? 'Лх' : 'Лхагва';
    case 'Thursday':
      return isShort ? 'Пү' : 'Пүрэв';
    case 'Friday':
      return isShort ? 'Ба' : 'Баасан';
    case 'Saturday':
      return isShort ? 'Бя' : 'Бямба';
    case 'Sunday':
      return isShort ? 'Ня' : 'Ням';
    default:
      return '';
  }
};

const getCalendarNormalAPI = (mainAPI, defaultFilter, onTable) => {
  if (onTable) {
    return mainAPI + (defaultFilter ? `?&filters=[${defaultFilter}]` : '');
  }

  return mainAPI + (defaultFilter ? `?filters=[${defaultFilter}]` : '');
};

export const getOrderCalenderAPI = ({
  defaultFilter,
  subFilter,
  filterEmployees,
  filterService,
  onTable = false,
}) => {
  const _defaultFilter = defaultFilter ? defaultFilter + ',' : '';

  let mainAPI = `${apiList.order}/list`;
  let empFilter = '';
  let serFilter = '';

  if (filterEmployees?.length > 0 && filterService) {
    empFilter = `["employeeId","IN",[${filterEmployees.map(
      (item) => `"${item}"`
    )}]]`;

    serFilter = `["serviceIds","LIKE","${filterService}"]`;

    mainAPI =
      mainAPI +
      `?${
        onTable ? '' : ''
      }filters=[${_defaultFilter}${empFilter},${serFilter}]`;
  } else if (filterService && !filterEmployees?.length > 0) {
    serFilter = `["serviceIds","LIKE","${filterService}"]`;

    mainAPI =
      mainAPI + `?${onTable ? '' : ''}filters=[${_defaultFilter}${serFilter}]`;
  } else if (filterEmployees?.length > 0 && !filterService) {
    empFilter = `["employeeId","IN",[${filterEmployees.map(
      (item) => `"${item}"`
    )}]]`;

    mainAPI =
      mainAPI + `?${onTable ? '' : ''}filters=[${_defaultFilter}${empFilter}]`;
  } else {
    mainAPI = getCalendarNormalAPI(mainAPI, defaultFilter, onTable);
  }

  if (subFilter) {
    mainAPI = mainAPI + subFilter;
  }

  return mainAPI;
};
