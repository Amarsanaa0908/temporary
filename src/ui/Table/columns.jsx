'use client';

import { useMemo } from 'react';
import moment from 'moment';
import { Tooltip } from '@/ui';
import { dataType, dateFormats } from '@/lib/constants';
import { createUUID, formatAmount, getIfEmpty } from '@/lib/helper';
import { BinIcon, SettingsIcon } from '@/utils/icons';
import { get } from 'react-hook-form';

const getStatus = (value) => {
  let _status = value;
  let bgColor = '';

  switch (value) {
    case 'NEW':
      _status = 'Шинэ'.toUpperCase();
      break;
    case 'ACTIVE':
      _status = 'Идэвхтэй'.toUpperCase();
      break;
    case 'ACCEPTED':
      _status = 'Зөвшөөрсөн'.toUpperCase();
      break;
    case 'SOON':
    case 'PENDING':
      _status = 'Хүлээгдэж буй'.toUpperCase();
      break;
    case 'EXPIRED':
      _status = 'Хугацаа дууссан'.toUpperCase();
      break;
    case 'CANCELLED':
      _status = 'Цуцалсан'.toUpperCase();
      break;
    case 'DELETED':
      _status = 'Утгасан'.toUpperCase();
      break;
    case 'QUIT':
      _status = 'Ажлаас хассан'.toUpperCase();
      break;
    case 'REJECTED':
    case 'DENIED':
      _status = 'Татгалзсан'.toUpperCase();
      break;
  }

  switch (_status) {
    case 'Тийм':
    case 'Тийм'.toUpperCase():
    case 'Биелсэн':
    case 'Биелсэн'.toUpperCase():
    case 'Зөвшөөрсөн':
    case 'Зөвшөөрсөн'.toUpperCase():
    case 'Зөвшөөрөгдсөн':
    case 'Зөвшөөрөгдсөн'.toUpperCase():
    case 'Идэвхтэй':
    case 'Идэвхтэй'.toUpperCase():
      bgColor = '#87d068'; // green
      break;

    case 'Шинэ':
    case 'Шинэ'.toUpperCase():
    case 'Явуулсан':
    case 'Явуулсан'.toUpperCase():
    case 'Ирсэн':
    case 'Ирсэн'.toUpperCase():
      bgColor = '#1e90ff'; // blue
      break;

    case 'Хугацаа дууссан':
    case 'Хугацаа дууссан'.toUpperCase():
    case 'Татгалзсан':
    case 'Татгалзсан'.toUpperCase():
    case 'Ирээгүй':
    case 'Ирээгүй'.toUpperCase():
      bgColor = 'var(--dark-color)';
      break;

    case 'Утгасан':
    case 'Утгасан'.toUpperCase():
    case 'Цуцлагдсан':
    case 'Цуцлагдсан'.toUpperCase():
    case 'Цуцалсан':
    case 'Цуцалсан'.toUpperCase():
      bgColor = '#ff5252'; // red
      break;

    case 'Төлбөр хүлээгдэж буй':
    case 'Төлбөр хүлээгдэж буй'.toUpperCase():
    case 'Хүлээгдэж буй':
    case 'Хүлээгдэж буй'.toUpperCase():
    case 'Холбогдож чадаагүй':
    case 'Холбогдож чадаагүй'.toUpperCase():
    case 'Ажлаас хассан':
    case 'Ажлаас хассан'.toUpperCase():
      bgColor = '#ffa500'; // orange
      break;

    default:
      break;
  }

  return (
    <span className={bgColor ? 'flex justify-center' : ''}>
      <p
        className='w-fit text-sm rounded-full px-2'
        style={{
          backgroundColor: bgColor,
          color: bgColor ? 'white' : 'black',
        }}
      >
        {String(_status).charAt(0).toUpperCase() +
          String(_status).slice(1).toLowerCase()}
      </p>
    </span>
  );
};

export const GetColumns = ({
  columns,
  actionHeader,
  actions,
  noActions,
  actionsHandler,
  rowOnClick,
}) =>
  useMemo(() => {
    let _columns = columns.map((col) => {
      if (col?.filterType === dataType.DATETIME) {
        return {
          ...col,
          shownSort: true,
          cell: ({ getValue }) =>
            getValue() && (
              <center className='text-nowrap'>
                {moment(getValue()).format(dateFormats.WITHOUT_TIME) ===
                '0001-01-01'
                  ? null
                  : moment(getValue()).format(dateFormats.WITH_TIME)}
              </center>
            ),
        };
      } else if (col?.filterType === dataType.DATE) {
        return {
          ...col,
          shownSort: true,
          cell: ({ getValue }) =>
            getValue() && (
              <center className='text-nowrap'>
                {moment(getValue()).format(dateFormats.WITHOUT_TIME) ===
                '0001-01-01'
                  ? null
                  : moment(getValue()).format(dateFormats.WITHOUT_TIME)}
              </center>
            ),
        };
      } else if (col?.filterType === dataType.AMOUNT) {
        return {
          ...col,
          shownSort: true,
          cell: ({ getValue }) =>
            getIfEmpty(getValue(), true) && (
              <center>{formatAmount(getValue()).formatted}</center>
            ),
        };
      } else if (String(col.accessorKey).includes('status')) {
        return {
          shownSort: true,
          ...col,
          cell: ({ getValue }) => getStatus(getValue()),
        };
      } else {
        return {
          shownSort: true,
          ...col,
        };
      }
    });

    let edited = [
      {
        accessorKey: 'number',
        header: '№',
        size: 48,
        pinningSide: 'left',
        enableColumnFilter: false,
        cell: ({ getValue }) => <center>{getValue()}</center>,
      },
      ..._columns,
      {
        accessorKey: 'action',
        header: actionHeader,
        size: 100,
        pinningSide: 'right',
        enableColumnFilter: false,
        cell: ({ row: { original: data } }) => {
          delete data?.number;

          return (
            <div className='flex justify-center items-center gap-1 text-[20px]'>
              {actions.map((action) => {
                let content;
                let disabled;

                if (data?.statusCode) {
                  if (
                    (action.key !== 'NOTE' &&
                      data.statusCode === 'ORDER_STATUS_DONE') ||
                    data.statusCode === 'ORDER_STATUS_CANCELLED'
                  ) {
                    disabled = true;
                  } else {
                    disabled = false;
                  }
                }

                if (data?.status) {
                  if (
                    (action.key === 'EDIT' && data.status === 'APPROVED') ||
                    data.status === 'CANCELLED' ||
                    data.status === 'SENT' ||
                    data.status === 'EXPIRED' ||
                    data.status === 'DENIED' ||
                    data.status === 'REJECTED' ||
                    data.status === 'ACCEPTED'
                  ) {
                    disabled = true;
                  } else {
                    disabled = false;
                  }
                }

                switch (action.key) {
                  case 'EDIT':
                    content = (
                      <Tooltip
                        key={action.key}
                        placement='top'
                        content={
                          <p className='text-sm text-nowrap'>
                            {action?.label ? action.label : 'Засах'}
                          </p>
                        }
                      >
                        <button
                          className='text_btn click_effect p-[2px] hover:bg-sky-400'
                          onClick={
                            actionsHandler
                              ? () => actionsHandler(action.key, data)
                              : null
                          }
                        >
                          <SettingsIcon />
                        </button>
                      </Tooltip>
                    );
                    break;

                  case 'DELETE':
                    content = (
                      <Tooltip
                        key={action.key}
                        placement='top'
                        content={
                          <p className='text-sm text-nowrap'>
                            {action?.label ? action.label : 'Устгах'}
                          </p>
                        }
                      >
                        <button
                          className='text_btn click_effect p-[2px] hover:bg-red-500'
                          onClick={
                            actionsHandler
                              ? () => actionsHandler(action.key, data)
                              : null
                          }
                        >
                          <BinIcon />
                        </button>
                      </Tooltip>
                    );
                    break;

                  default:
                    content = (
                      <Tooltip
                        key={action.key}
                        placement='top'
                        content={
                          <p className='text-sm text-nowrap'>{action.label}</p>
                        }
                      >
                        <button
                          className='text_btn click_effect p-[3px] hover:bg-gray-200 hover:text-dark'
                          onClick={
                            actionsHandler
                              ? () => actionsHandler(action.key, data)
                              : null
                          }
                        >
                          <span className='p-[3px]'>{action.icon}</span>
                        </button>
                      </Tooltip>
                    );
                }

                return (
                  <div
                    key={createUUID()}
                    className={disabled ? 'pointer-events-none opacity-30' : ''}
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          );
        },
      },
    ];

    if (!actions.length > 0 || noActions) {
      edited = edited.filter((item) => item.accessorKey !== 'action');
    }

    return edited;
  }, [columns, actionHeader, actions, actionsHandler, rowOnClick]);
