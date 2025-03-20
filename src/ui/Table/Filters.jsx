'use client';

import { useCallback, useEffect, useState } from 'react';
import { DatePicker, FormElement, InputDouble, Select } from '@/ui';
import { dataType, filterActions } from '@/lib/constants';
import { CleanIcon } from '@/utils/icons';
import { callGet } from '@/axios/api';

const Filters = ({
  TABLE,
  filterMap,
  noFilter,
  createButtonText,
  downloadTitle,
  otherButtons,
  setFilterMap,
  downloadHandler,
  createHandler,
}) => {
  const [searchCols, setSearchCols] = useState();
  const [subSecOptions, setSubSecOptions] = useState([]);

  // const fetchOptionWithParent = useCallback(() => {
  //   const _searchCols = [];

  //   TABLE.getHeaderGroups().map((headerGroup) =>
  //     headerGroup.headers.map(async (header) => {
  //       if (header.isPlaceholder || header.column.getCanFilter()) {
  //         const { columnDef } = header.column;

  //         let _columnDef = columnDef;
  //         _searchCols.push(columnDef); // zow daraalaltai def-iig _searchCols-nd anhdagch utgaar avav

  //         if (columnDef?.parentCell) {
  //           const apiOptions = [];

  //           const res = await callGet(
  //             `ref?filters=[["parent_code", "${}"]]`
  //           );

  //           if (res?.items?.length > 0) {
  //             const { items } = res;

  //             items.map((item) =>
  //               apiOptions.push({ value: item.code, label: item.name })
  //             );

  //             _columnDef = { ...columnDef, optionItems: apiOptions };
  //           }
  //         }

  //         const findIdx = _searchCols.indexOf(columnDef);
  //         _searchCols.splice(findIdx, 1, _columnDef); // optionItems bolgoson utgiig zow daraalald oruulj bn
  //       }
  //     })
  //   );

  //   setSearchCols(_searchCols);
  // }, [TABLE, filterMap]);

  const fetchSubSecOptions = useCallback(() => {
    TABLE.getHeaderGroups().map((headerGroup) =>
      headerGroup.headers.map(async (header) => {
        if (header.isPlaceholder || header.column.getCanFilter()) {
          const { columnDef } = header.column;

          if (columnDef?.parentCell) {
            const parentCode = filterMap.get(columnDef.parentCell)?.filtering;

            if (parentCode) {
              callGet(`ref?filters=[["parent_code", "${parentCode}"]]`).then(
                (res) => {
                  if (res?.items?.length > 0) {
                    const { items } = res;

                    const _options = items.map((item) => ({
                      value: item.code,
                      label: item.name,
                    }));

                    setSubSecOptions(_options);
                  }
                }
              );
            }
          }
        }
      })
    );
  }, [TABLE, filterMap]);

  useEffect(() => {
    fetchSubSecOptions();
  }, [fetchSubSecOptions]);

  useEffect(() => {
    const _searchCols = [];

    TABLE.getHeaderGroups().map((headerGroup) =>
      headerGroup.headers.map(async (header) => {
        if (header.isPlaceholder || header.column.getCanFilter()) {
          const { columnDef } = header.column;

          let _columnDef = columnDef;
          _searchCols.push(columnDef); // zow daraalaltai def-iig _searchCols-nd anhdagch utgaar avav

          if (columnDef?.optionAPI) {
            const apiOptions = [];

            const res = await callGet(columnDef.optionAPI);

            if (res?.items?.length > 0) {
              const { items } = res;

              items.map((item) =>
                apiOptions.push({ value: item.code, label: item.name })
              );

              _columnDef = { ...columnDef, optionItems: apiOptions };
            }
          }

          const findIdx = _searchCols.indexOf(columnDef);
          _searchCols.splice(findIdx, 1, _columnDef); // optionItems bolgoson utgiig zow daraalald oruulj bn
        }
      })
    );

    setSearchCols(_searchCols);
  }, [TABLE]);

  const getAction = (value, type, valueTo) => {
    switch (type) {
      case dataType.NUMBER:
      case dataType.SELECT:
        return {
          filtering: value,
          action: filterActions.EQUALS,
        };

      case dataType.TEXT:
      case dataType.TEXTAREA:
        return {
          filtering: value,
          action: filterActions.CONTAINS,
        };

      case dataType.AMOUNT:
        return {
          filtering: value,
          filteringTo: valueTo,
          action: filterActions.THAN_EQUAL,
        };

      case dataType.DATE:
      case dataType.DATETIME:
        return {
          filtering: value,
          filteringTo: valueTo,
          action: filterActions.IN_RANGE,
        };

      default:
        break;
    }
  };

  const onChangeHandler = (key, value, type, valueTo) => {
    const addMap = filterMap.set(key, getAction(value, type, valueTo));

    setFilterMap(new Map(addMap));
  };

  const renderFilterInput = (column) => {
    const KEY = column?.accessorFilterKey
      ? column.accessorFilterKey
      : column.accessorKey;

    let INPUT = (
      <input
        className='rounded_input w-full'
        placeholder='Хайх...'
        // value={header.column.getFilterValue() ?? ''}
        value={filterMap.get(KEY)?.filtering ?? ''}
        // onChange={(e) => header.column.setFilterValue(e.target.value)}
        onChange={(e) => onChangeHandler(KEY, e.target.value, dataType.TEXT)}
      />
    );

    if (column?.filterType === dataType.SELECT) {
      INPUT = (
        <Select
          options={column?.optionItems ?? []}
          rounded
          hiddenClear
          value={filterMap.get(KEY)?.filtering ?? ''}
          onChange={(sel) =>
            onChangeHandler(KEY, sel && sel.value, column.filterType)
          }
        />
      );
    }

    if (column?.parentCell) {
      INPUT = (
        <Select
          options={subSecOptions}
          rounded
          hiddenClear
          value={filterMap.get(KEY)?.filtering ?? ''}
          onChange={(sel) =>
            onChangeHandler(KEY, sel && sel.value, column.filterType)
          }
        />
      );
    }

    if (column?.filterType === dataType.AMOUNT) {
      const _filtering = filterMap.get(KEY)?.filtering;
      const _filteringTo = filterMap.get(KEY)?.filteringTo;

      const _value = [_filtering ?? '', _filteringTo ?? ''];

      INPUT = (
        <InputDouble
          placeholder={['Бага утга', 'Их утга']}
          value={_value}
          rounded
          onChange={(val) =>
            onChangeHandler(KEY, val[0], column.filterType, val[1])
          }
        />
      );
    }

    if (String(column?.filterType).includes('date')) {
      const _filtering = filterMap.get(KEY)?.filtering;
      const _filteringTo = filterMap.get(KEY)?.filteringTo;

      const _value = [_filtering, _filteringTo];

      INPUT = (
        <DatePicker
          value={_value}
          range
          rounded
          onChange={(date) =>
            onChangeHandler(KEY, date[0], column.filterType, date[1])
          }
        />
      );
    }

    return INPUT;
  };

  const renderButtons = () => {
    const buttons = [];

    if (createHandler) {
      buttons.push({ text: createButtonText, onClick: createHandler });
    }

    if (downloadTitle) {
      buttons.push({ text: 'Татах', onClick: downloadHandler });
    }

    if (otherButtons?.length > 0) {
      buttons.push(...otherButtons);
    }

    return buttons.map((item, idx) => (
      <button
        key={`tableBTN__${idx + 1}`}
        className={[
          'h-auto gap-1 text-sm py-1 px-[6px]',
          item?.outline ? 'normal_btn' : '',
        ].join(' ')}
        onClick={item.onClick}
      >
        {item.text}
      </button>
    ));
  };

  if (!noFilter || createHandler || downloadTitle) {
    return (
      <div
        className={[
          'flex flex-col gap-3 mb-4.5',
          noFilter ? '' : 'border-b pb-2',
        ].join(' ')}
      >
        {noFilter || (
          <div className='w-full grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-3 text-sm'>
            {searchCols &&
              searchCols.map((col) => (
                <span
                  key={col.accessorKey}
                  className={[
                    'h-full flex flex-col justify-end gap-1',
                    col?.filterType === dataType.AMOUNT ||
                    String(col?.filterType).includes('date')
                      ? 'col-span-2'
                      : '',
                  ].join(' ')}
                >
                  <FormElement
                    label={col?.filterLabel ? col.filterLabel : col.header}
                    rounded
                    hideAsterisk
                  >
                    {renderFilterInput(col)}
                  </FormElement>
                </span>
              ))}
          </div>
        )}

        <div className='flex justify-between'>
          <span className='flex gap-3'>{renderButtons()}</span>

          {noFilter || (
            <button
              className='normal_btn h-auto gap-1 text-sm py-1 px-[6px]'
              onClick={() => setFilterMap(new Map())}
            >
              <CleanIcon size={18} /> Цэвэрлэх
            </button>
          )}
        </div>
      </div>
    );
  }
};

export default Filters;
