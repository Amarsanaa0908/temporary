'use client';

import { useEffect, useState } from 'react';
import { IoSearchOutline, IoChevronDown, IoClose } from 'react-icons/io5';
import RctSelect, { components } from 'react-select';

const Select = ({
  placeholder = 'Сонгох...',
  options,
  value,
  defaultValue,
  alert = false,
  widthFit = false,
  // menuFull = false,
  rounded = false,
  searchable = false,
  shownClear = false,
  multiple = false,
  disabled = false,
  onChange,
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  let _placeholder = placeholder;
  let round = '8px';

  if (searchable && !placeholder) {
    _placeholder = 'Сонгох/Хайх...';
  }

  if (rounded) {
    round = '58px';
  }

  const getObjValue = () => {
    if (multiple) {
      return value;
    }

    if (options?.length > 0) {
      const find = options.find((item) => item.value === value);

      return find ?? null;
    }
  };

  const getDisabledLabel = () => {
    if (getObjValue()) {
      const _value = getObjValue();

      if (_value?.length > 0) {
        const _labels = _value.map((val) => val.label);

        return _labels.join(', ');
      } else {
        return _value.label;
      }
    }
  };

  return !isMounted || disabled ? (
    <div
      className='cursor-not-allowed w-full h-[36px] flex items-center bg-light_grey text-gray-500 text-sm px-[8px]'
      style={{ borderRadius: round }}
    >
      {getDisabledLabel() ? getDisabledLabel() : _placeholder}
    </div>
  ) : (
    <RctSelect
      styles={CUSTOM_STYLES(
        multiple,
        widthFit,
        // menuFull,
        round,
        searchable,
        alert
      )}
      components={{
        DropdownIndicator: ({ selectProps }) => (
          <div className='w-[36px] grid place-content-center text-gray-400 text-lg'>
            {searchable && selectProps.menuIsOpen ? (
              <IoSearchOutline />
            ) : (
              <IoChevronDown />
            )}
          </div>
        ),
        ClearIndicator: (props) => (
          <components.ClearIndicator {...props}>
            <IoClose
              className='text-gray-400'
              size={18}
            />
          </components.ClearIndicator>
        ),
      }}
      placeholder={_placeholder}
      options={options}
      value={getObjValue()}
      defaultValue={defaultValue}
      isClearable={shownClear}
      isSearchable={searchable}
      isMulti={multiple}
      isDisabled={disabled}
      onChange={onChange}
    />
  );
};

const CUSTOM_STYLES = (
  multiple,
  widthFit,
  // menuFull,
  round,
  searchable,
  alert
) => {
  function getBorderOutline(_menuIsOpen) {
    if (alert) {
      return {
        border: '2px solid rgba(255, 0, 0, 0.48)',
        // outline: '3.2px solid rgba(255, 0, 0, 0.32)',
      };
    }

    if (_menuIsOpen) {
      return {
        border: '2px solid rgba(108, 48, 237, 0.48)',
        // outline: '3.2px solid rgba(108, 48, 237, 0.32)',
      };
    } else {
      return {
        border: '2px solid var(--grey-color)',
        // outline: 'none',
      };
    }
  }

  function getCursor(_isDisabled, _menuIsOpen, _searchable) {
    if (_isDisabled) {
      return 'not-allowed';
    }

    if (_menuIsOpen && _searchable) {
      return 'text';
    } else {
      return 'pointer';
    }
  }

  return {
    container: (base) => ({
      ...base,
      width: widthFit || '100%',
    }),
    control: (base, state) => ({
      ...base,
      cursor: getCursor(state.isDisabled, state.menuIsOpen, searchable),
      minHeight: '34px',
      height: multiple ? 'min-content' : '34px',
      flexWrap: 'nowrap',
      boxShadow: 'none',
      color: 'var(--dark-color)',
      borderRadius: round,
      border: getBorderOutline(state.menuIsOpen).border,
      outline: getBorderOutline(state.menuIsOpen).outline,
      fontSize: '14px',
      '&:hover': {
        border: '2px solid rgba(108, 48, 237, 0.48)',
      },
    }),
    valueContainer: () => ({
      display: 'flex',
      alignItems: 'center',
      padding: '0 8px',
    }),
    menu: (base) => ({
      ...base,
      zIndex: 20,
      // width: menuFull ? '100%' : 'max-content',
      whiteSpace: 'nowrap',
      marginTop: 4,
      padding: 0,
    }),
    option: (base, state) => ({
      ...base,
      cursor: 'pointer',
      height: '28px !important',
      lineHeight: '30px',
      backgroundColor: 'white',
      color: state.isSelected ? 'var(--primary-color)' : 'black',
      padding: '0 8px',
      '&:hover': {
        backgroundColor: 'var(--primary-color)',
        color: 'white',
      },
    }),
    placeholder: () => ({
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      color: '#a9a9a9',
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: 'var(--primary-color)',
      borderRadius: round,
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: 'white',
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: 'white',
      borderRadius: round,
      ':hover': {
        backgroundColor: 'red',
      },
    }),
    singleValue: (base) => ({
      ...base,
      lineHeight: '34px',
      margin: '0',
      padding: '0',
    }),
  };
};

export default Select;
