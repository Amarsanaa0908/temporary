'use client';

import { useEffect, useState } from 'react';
import { saveAs } from 'file-saver';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { formatAmount, phoneOnChange } from '@/lib/helper';
import {
  DatePicker,
  FormElement,
  InputDouble,
  Notification,
  Select,
  SelectTimes,
} from '@/ui';
import { CleanIcon } from '../icons';
import { apiList, callGet, callGetExcelInstance } from '@/axios/api';

const Filters = ({
  urlType,
  filters = [],
  excelName,
  topType,
  setIsValid,
  setIsLoading,
  fetchData,
  setTopType,
}) => {
  /* ============ Required utgiig toostoh ============ */
  const _TOTAL_REQUIRED = filters.filter(
    (item) => item?.required === true
  ).length;
  let _VALIDATED_NUMBER = 0;
  /* ================================================ */

  const [branches, setBranches] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [services, setServices] = useState([]);
  const [searchFilters, setSearchFilters] = useState(new Map());
  const [excelAPI, setExcelAPI] = useState('');

  useEffect(() => {
    let branchParam = '';

    if (filters.find((item) => item.key === 'branch')) {
      branchParam = searchFilters.get('branch')
        ? `?id=${searchFilters.get('branch')}`
        : '';

      callGet(`${apiList.branch}/list`).then((res) => {
        if (res?.items?.length > 0) {
          setBranches(res.items);
        }
      });
    }

    callGet(`ref/employee${branchParam}`).then((res) => {
      if (res?.items?.length > 0) {
        setEmployees(res.items);
      }
    });

    callGet('ref/service').then((res) => {
      if (res?.items?.length > 0) {
        setServices(res.items);
      }
    });
  }, [searchFilters]);

  const getFilterDurations = () => {
    const times = [];

    let hour = 0;
    let minute = 30;

    while (hour < 24) {
      if (minute === 60) {
        minute = 0;
        hour++;
      } else {
        const time =
          (hour ? `${hour}цаг ` : '') + (minute ? `${minute}мин` : '');

        times.push({
          label: time,
          value: hour * 60 + minute,
        });

        minute += 30;
      }
    }

    times.length > 0 && times.push({ label: '24цаг', value: 1440 });

    return times;
  };

  const getSelectOptions = (key) => {
    switch (key) {
      case 'branch':
        return branches.map((item) => {
          return {
            label: item.nickname,
            value: item.id,
          };
        });

      case 'employeeId':
        return employees.map((item) => {
          return {
            label: item.name,
            value: item.id,
          };
        });

      case 'serviceId':
        return services.map((item) => {
          return {
            label: item.name,
            value: item.id,
          };
        });

      case 'duration':
        return getFilterDurations();

      case 'statusCode':
        return [
          {
            label: 'Идэвхтэй',
            value: 'ORDER_STATUS_ACTIVE',
          },
          {
            label: 'Ирсэн',
            value: 'ORDER_STATUS_DONE',
          },
          {
            label: 'Цуцлагдсан',
            value: 'ORDER_STATUS_CANCELLED',
          },
          {
            label: 'Ирээгүй',
            value: 'ORDER_STATUS_NOT_DONE',
          },
        ];

      case 'topType':
        return [
          {
            label: 'Хэрэглэгч',
            value: 'user',
          },
          {
            label: 'Ажилтан',
            value: 'employee',
          },
          {
            label: 'Үйлчилгээ',
            value: 'service',
          },
        ];

      case 'sort':
        return [
          {
            label: 'Орлогоор',
            value: 'total',
          },
          {
            label: 'Давтамжаар',
            value: 'cnt',
          },
        ];

      case 'limit':
        return [
          {
            label: '10',
            value: '10',
          },
          {
            label: '20',
            value: '20',
          },
          {
            label: '30',
            value: '30',
          },
          {
            label: '50',
            value: '50',
          },
          {
            label: '100',
            value: '100',
          },
        ];

      default:
        return [];
    }
  };

  const generateParams = () => {
    let PARAMS = '';

    filters.map((filter) => {
      let query = '';

      const { key, type } = filter;
      const childKeys = filter?.childKeys;

      const getObjValue = (_key) => searchFilters.get(_key);

      if (filter.required && getObjValue(key)) {
        _VALIDATED_NUMBER++;
      }

      // ARRAY[0], ARRAY[1] gh ued busad childKeys-tai filter deer aldaa garj bsan tul bichiw
      if (getObjValue(key)) {
        if (childKeys) {
          const FIRST_QUERY = childKeys[0] === 'startDate' ? '' : '&';

          const START = getObjValue(key)[0]
            ? FIRST_QUERY + `${childKeys[0]}=${getObjValue(key)[0]}`
            : '';

          const END = getObjValue(key)[1]
            ? `&${childKeys[1]}=${getObjValue(key)[1]}`
            : '';

          query = START + END;
        } else if (type === 'multiSelect') {
          const arr = getObjValue(key);
          const values = arr.map((item) => item.value);

          query = `&${key}=${String(values)}`;
        } else {
          query = key === 'topType' ? '' : `&${key}=${getObjValue(key) || ''}`;
        }
      }

      // map luu oruulahdaa startTime, endTime gj salgaj bga tul tusd ni if bichiw
      if (type === 'rangeTime') {
        const START_TIME = getObjValue(childKeys[0])
          ? `&${childKeys[0]}=${getObjValue(childKeys[0])}`
          : '';

        const END_TIME = getObjValue(childKeys[1])
          ? `&${childKeys[1]}=${getObjValue(childKeys[1])}`
          : '';

        query = START_TIME + END_TIME;
      }

      PARAMS += query;
    });

    return PARAMS;
  };

  const onChangeHandler = (key, value) => {
    let _URL_TYPE = urlType;

    const NEW_MAP = new Map(searchFilters.set(key, value));
    setSearchFilters(NEW_MAP);

    const _PARAMS = generateParams();

    if (urlType === 'top') {
      _URL_TYPE = searchFilters.get('topType');

      setTopType(searchFilters.get('topType'));
    }

    if (_TOTAL_REQUIRED === _VALIDATED_NUMBER) {
      const _API = `${apiList.report}/${_URL_TYPE}?${_PARAMS}`;

      setIsValid(true);
      setExcelAPI(_API);

      callGet(_API).then((res) => {
        setIsLoading(true);

        if (res?.data?.length > 0) {
          const { data } = res;

          const DATA = data.map((item, idx) => {
            return {
              key: idx,
              ...item,
            };
          });

          fetchData(DATA);
          setIsLoading(false);
        } else {
          fetchData([]);
          setIsLoading(false);
        }
      });
    }
  };

  const getExcelName = () => {
    let text;

    switch (topType) {
      case 'user':
        text = 'хэрэглэгчийн';
        break;
      case 'employee':
        text = 'ажилтны';
        break;
      case 'service':
        text = 'үйлчилгээний';
        break;
      default:
        text = '';
    }

    return urlType === 'top' ? `ТОП ${text} тайлан` : excelName;
  };

  const downloadToExcel = () => {
    if (excelAPI) {
      callGetExcelInstance(`${excelAPI}&isExcel=1`)
        .then((res) => {
          if (res) {
            const blob = new Blob([res.data], {
              type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            });

            saveAs(
              blob,
              `${getExcelName()} (${moment().format(
                dateFormats.WITH_TIME
              )}).xlsx`
            );
          } else {
            Notification.error({ desc: 'Түр хүлээгээд дахин оролдоно уу' });
          }
        })
        .catch(() => Notification.error({ desc: 'Дахин оролдоно уу' }));
    }
  };

  const onClear = () => {
    _VALIDATED_NUMBER = 0;

    setIsValid(false);
    setExcelAPI('');

    setSearchFilters(new Map());
    fetchData([]);
  };

  const whichInput = (filter) => {
    const { key, childKeys, type } = filter;

    switch (type) {
      case 'rangeDate':
        const getDates = (dates) =>
          dates?.length > 0 ? dates.map((date) => new Date(date)) : [];

        return (
          <DatePicker
            value={getDates(searchFilters.get(key))}
            range
            rounded
            shownCleaner
            onChange={(vals) => onChangeHandler(key, vals)}
          />
        );
      case 'rangeTime':
        return (
          <div className='w-full flex'>
            <SelectTimes
              placeholder='Эхлэх'
              value={searchFilters.get(childKeys[0])}
              rounded
              onChange={(sel) =>
                onChangeHandler(childKeys[0], sel && sel.value)
              }
            />
            <SelectTimes
              placeholder='Дуусах'
              value={searchFilters.get(childKeys[1])}
              rounded
              onChange={(sel) =>
                onChangeHandler(childKeys[1], sel && sel.value)
              }
            />
          </div>
        );
      case 'select':
        return (
          <Select
            options={getSelectOptions(key)}
            value={searchFilters.get(key)}
            rounded
            onChange={(sel) => onChangeHandler(key, sel && sel.value)}
          />
        );
      case 'multiSelect':
        return (
          <Select
            value={searchFilters.get(key) || null}
            multiple
            rounded
            options={getSelectOptions(key)}
            onChange={(sel) => onChangeHandler(key, sel)}
          />
        );
      case 'amount':
        const formatted = searchFilters
          .get(key)
          ?.map((val) => formatAmount(val, 1).formatted);

        const parseAmount = (vals) =>
          vals?.map((val) => formatAmount(val).parse);

        return (
          <InputDouble
            placeholder={['Бага утга', 'Их утга']}
            value={formatted}
            after={<p className='pr-1'>₮</p>}
            rounded
            onChange={(vals) => onChangeHandler(key, parseAmount(vals))}
          />
        );

      default:
        const getValue = (e) => {
          let val = e.target.value;

          if (phoneOnChange(e)?.target.value) {
            val = phoneOnChange(e)?.target.value;
          }

          return val;
        };

        return (
          <input
            className='w-full rounded_input'
            placeholder='Бичих'
            value={searchFilters.get(key) || ''}
            onChange={(e) => onChangeHandler(key, getValue(e))}
          />
        );
    }
  };

  const renderFilters = () => {
    if (filters?.length > 0) {
      return filters.map((filter) => (
        <div
          key={filter.key}
          className={[
            filter.type === 'rangeTime' ? 'lg:col-span-2 xl:col-span-1' : '',
            filter.type === 'multiSelect' ? 'md:col-span-2 xl:col-span-1' : '',
          ].join(' ')}
        >
          <FormElement
            key={filter.label}
            label={filter.label}
            hideAsterisk={!filter?.required}
            rounded
          >
            {whichInput(filter)}
          </FormElement>
        </div>
      ));
    }
  };

  return (
    <div className='flex flex-col gap-3 border-b pb-2'>
      <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-4.5'>
        {renderFilters()}
      </div>

      <div
        className={[
          'flex gap-4',
          excelAPI ? 'justify-between' : 'justify-end',
        ].join(' ')}
      >
        {excelAPI && (
          <button
            className='h-auto gap-1 text-sm py-1 px-[6px]'
            onClick={downloadToExcel}
          >
            Татах
          </button>
        )}

        <button
          className='normal_btn h-auto gap-1 text-sm py-1 px-[6px]'
          onClick={onClear}
        >
          <CleanIcon /> Цэвэрлэх
        </button>
      </div>
    </div>
  );
};

export default Filters;
