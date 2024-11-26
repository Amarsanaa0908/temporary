'use client';

import { useState } from 'react';
import {
  DatePicker,
  FormElement,
  InputDouble,
  Select,
  SelectTimes,
} from '@/ui';

const Demo = () => {
  const [filterMap, setFilterMap] = useState(new Map());

  const FILTERS = [
    {
      required: true,
      key: 'dates',
      childKeys: ['startDate', 'endDate'],
      label: 'Огноо',
      type: 'rangeDate',
    },
    {
      key: 'times',
      childKeys: ['startTime', 'endTime'],
      label: 'Цаг',
      type: 'rangeTime',
    },
    {
      key: 'duration',
      label: 'Үргэжлэх хугацаа',
      type: 'select',
    },
    {
      key: 'customerName',
      label: 'Захиалагчийн нэр',
    },
    {
      key: 'customerPhone',
      label: 'Захиалагчийн утас',
      type: 'phone',
    },
    {
      key: 'serviceId',
      label: 'Үйлчилгээ',
      type: 'select',
    },
    {
      key: 'employeeId',
      label: 'Ажилтны нэр',
      type: 'select',
    },
    {
      key: 'orderDates',
      childKeys: ['orderDateStart', 'orderDateEnd'],
      label: 'Захиалга өгсөн огноо',
      type: 'rangeDate',
    },
    {
      key: 'prePayment',
      childKeys: ['prePaymentMin', 'prePaymentMax'],
      label: 'Урьдчилгаа төлбөр',
      type: 'amount',
    },
    {
      label: 'Төлөв',
      key: 'statusCode',
      type: 'multiSelect',
    },
  ];

  const generateParams = () => {
    let PARAMS = '';

    FILTERS.map((filter) => {
      let query = '';

      const { key, type } = filter;
      const childKeys = filter?.childKeys;

      const getObjValue = (_key) => filterMap.get(_key);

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
          query = `&${key}=${getObjValue(key) || ''}`;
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
  };

  const onChangeHandler = (key, value) => {
    let _value = value;

    const NEW_MAP = new Map(filterMap.set(key, _value));
    setFilterMap(NEW_MAP);

    generateParams();
  };

  const whichInput = (filter) => {
    const { key, childKeys, type } = filter;

    switch (type) {
      case 'rangeDate':
        const getDates = (dates) =>
          dates?.length > 0 ? dates.map((date) => new Date(date)) : [];

        return (
          <DatePicker
            value={getDates(filterMap.get(key))}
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
              value={filterMap.get(childKeys[0])}
              rounded
              onChange={(sel) =>
                onChangeHandler(childKeys[0], sel && sel.value)
              }
            />
            <SelectTimes
              placeholder='Дуусах'
              value={filterMap.get(childKeys[1])}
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
            value={filterMap.get(key)}
            rounded
            onChange={(sel) => onChangeHandler(key, sel && sel.value)}
          />
        );
      case 'multiSelect':
        return (
          <Select
            multiple
            rounded
            onChange={(sel) => onChangeHandler(key, sel)}
          />
        );
      case 'amount':
        return (
          <InputDouble
            placeholder={['Бага утга', 'Их утга']}
            value={filterMap.get(key)}
            rounded
            onChange={(vals) => onChangeHandler(key, vals)}
          />
        );

      default:
        return (
          <input
            className='w-full rounded_input'
            placeholder='Бичих'
            value={filterMap.get(key) || ''}
            type={type === 'phone' ? 'number' : 'text'}
            onChange={(e) => onChangeHandler(key, e.target.value)}
          />
        );
    }
  };

  const renderFilters = () => {
    if (FILTERS?.length > 0) {
      return FILTERS.map((filter) => (
        <FormElement
          key={filter.label}
          label={filter.label}
          hideAsterisk={!filter?.required}
        >
          {whichInput(filter)}
        </FormElement>
      ));
    }
  };

  const onClear = () => {
    setFilterMap(new Map());
  };

  return (
    <div>
      <div className='grid grid-cols-2 lg:grid-cols-4 gap-4.5'>
        {renderFilters()}
      </div>

      <button
        className='normal_btn gap-1'
        onClick={onClear}
      >
        Цэвэрлэх
      </button>
    </div>
  );
};

export default Demo;
