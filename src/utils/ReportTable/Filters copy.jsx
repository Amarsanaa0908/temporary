'use client';

import { useEffect, useState } from 'react';
import { saveAs } from 'file-saver';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import {
  DatePicker,
  FormElement,
  InputAddon,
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

  const [boom, setBoom] = useState('');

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

  const getFilterValue = (key) => {
    return searchFilters.get(key);
  };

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

  const getQueryParam = (key) => {
    let value = getFilterValue(key);

    if (key === 'topType') {
      return;
    }

    if (value) {
      if (key === 'statusCode') {
        value = String(value);
      }

      if (filters.find((item) => item.key === 'branch')) {
        return key === 'branch' ? `id=${value}` : `&${key}=${value}`;
      } else {
        return key === 'startDate' ? `${key}=${value}` : `&${key}=${value}`;
      }
    } else {
      return null;
    }
  };

  const generateParams = () => {
    let PARAMS = '';

    filters.forEach((item) => {
      if (item.merged) {
        const { children } = item;

        children.forEach((child) => {
          const _par = getQueryParam(child.key);

          if (_par) {
            PARAMS += _par;
          }
        });
      } else {
        if (item.required && getFilterValue(item.key)) {
          _VALIDATED_NUMBER++;
        }

        const _par = getQueryParam(item.key);

        if (_par) {
          PARAMS += _par;
        }
      }
    });

    return PARAMS;
  };

  const onChangeHandler = (key, value) => {
    let _URL_TYPE = urlType;

    const NEW_MAP = new Map(searchFilters.set(key, value));
    setSearchFilters(NEW_MAP);

    const _PARAMS = generateParams();
    setBoom(_PARAMS);

    if (urlType === 'top') {
      _URL_TYPE = getFilterValue('topType');

      setTopType(getFilterValue('topType'));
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
            Notification.error({ desc: 'Түр хүлээгээд ахин оролдоно уу' });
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

  const whichInput = (inputType, key, label, merged) => {
    switch (inputType) {
      case 'date':
        return (
          <DatePicker
            key={key}
            value={getFilterValue(key)}
            onChange={(date) => onChangeHandler(key, date)}
          />
        );
      case 'time':
        return (
          <SelectTimes
            key={key}
            value={getFilterValue(key)}
            onChange={(opt) => onChangeHandler(key, opt && opt.value)}
          />
        );
      case 'select':
        return (
          <Select
            key={key}
            options={getSelectOptions(key)}
            value={getFilterValue(key)}
            onChange={(opt) => onChangeHandler(key, opt && opt.value)}
          />
        );
      case 'multiSelect':
        return (
          <Select
            key={key}
            options={getSelectOptions(key)}
            value={getFilterValue(key) || []}
            multiple
            onChange={(selected) => onChangeHandler(key, selected)}
          />
        );
      case 'amount':
        return (
          <InputAddon
            key={key}
            type='number'
            placeholder={label}
            after='₮'
            min={0}
            value={getFilterValue(key) || ''}
            onChange={(e) => onChangeHandler(key, e.target.value)}
          />
        );
      case 'intInput':
        return (
          <input
            key={key}
            className='w-full'
            type='number'
            placeholder='Бичих'
            min={0}
            value={getFilterValue(key) || ''}
            onChange={(e) => onChangeHandler(key, e.target.value)}
          />
        );

      default:
        return (
          <input
            key={key}
            className='w-full'
            placeholder='Бичих'
            value={getFilterValue(key) || ''}
            onChange={(e) => onChangeHandler(key, e.target.value)}
          />
        );
    }
  };

  const renderFilters = () => {
    if (filters?.length > 0) {
      return filters.map((item) => {
        if (item.merged) {
          return (
            <FormElement
              key={item.label}
              label={item.label}
              hideAsterisk={!item?.required}
            >
              <div className='flex gap-3'>
                {item.children.map((child) =>
                  whichInput(child.type, child.key, child.label, true)
                )}
              </div>
            </FormElement>
          );
        } else {
          return (
            <FormElement
              key={item.label}
              label={item.label}
              hideAsterisk={!item?.required}
            >
              {whichInput(item.type, item.key, item.label)}
            </FormElement>
          );
        }
      });
    }
  };

  return (
    <div className='flex flex-col gap-3 border-b pb-2'>
      <div className='grid grid-cols-2 lg:grid-cols-4 gap-4.5'>
        {renderFilters()}
      </div>

      <div
        className={[
          'flex gap-4',
          excelAPI ? 'justify-between' : 'justify-end',
        ].join(' ')}
      >
        {boom}
        {excelAPI && <button onClick={downloadToExcel}>Татах</button>}

        <button
          className='normal_btn gap-1'
          onClick={onClear}
        >
          <CleanIcon /> Цэвэрлэх
        </button>
      </div>
    </div>
  );
};

export default Filters;
