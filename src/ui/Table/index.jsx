'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  useReactTable,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
} from '@tanstack/react-table';
import { FaCaretUp, FaCaretDown } from 'react-icons/fa6';
import { FiPlusCircle } from 'react-icons/fi';
import { saveAs } from 'file-saver';
import Pagination from 'react-responsive-pagination';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { createUUID, getIfEmpty, getParamsTable } from '@/lib/helper';
// import { ChevronArrow } from '@/utils/icons';
import { callGetExcelInstance, callGetList } from '@/axios/api';
import { GetColumns } from './columns';
import Filters from './Filters';
import { Notification } from '..';

const Table = ({
  api = '',
  customQuery = '',
  data,
  columns = [],
  /* ======== columns ==================
    - accessorKey !* REQUIRED *!
    - accessorFilterKey
    - header !* REQUIRED *!
    - parentCell
    - enableColumnFilter
    - shownSort
    - hideFromTable
    - filterType !* DEFAULT IS TEXT *!
    - optionAPI || optionItems 
  ====================================== */
  loading,
  actionHeader = 'Үйлдэл',
  downloadTitle = null,
  otherButtons = [],
  /* ======== otherButtons =========================================
    [
      { text: any, outline: boolean (not required), onClick: func },
       ...
    ]
  ================================================================== */
  createButtonText = (
    <>
      <FiPlusCircle size={16} /> Нэмэх
    </>
  ),
  actions = [],
  /* ===== actions =======
    - key
    - icon
    - label 
  ======================== */
  rowCount = 50,
  noParams = false,
  noFilter = false,
  noActions = false,
  noPagination = false,
  /* Functions */
  createHandler,
  rowOnClick,
  actionsHandler,
}) => {
  const [fetchData, setFetchData] = useState([]);
  const [filterMap, setFilterMap] = useState(new Map());
  const [sortingCol, setSortingCol] = useState({});
  const [dataSorting, setDataSorting] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(rowCount);
  const [totalCount, setTotalCount] = useState(null);
  const [totalPages, setTotalPages] = useState(null);
  const [pinnedColumns, setPinnedColumns] = useState({
    left: [''],
    right: [''],
  });

  const fetchList = useCallback(async () => {
    if (data) {
      setTotalCount(data?.length);
    } else {
      const params = getParamsTable({
        customQuery,
        filterMap,
        sortingCol,
        currentPage,
        pageSize,
        noParams,
        noPagination,
      });

      const res = await callGetList(`${api}${params}`);

      setFetchData(res?.items || []);
      setTotalCount(res?.total);
      setTotalPages(res?.total_pages);
    }
  }, [
    api,
    data,
    customQuery,
    filterMap,
    sortingCol,
    currentPage,
    pageSize,
    noParams,
    noPagination,
  ]);

  useEffect(() => {
    fetchList();
  }, [loading, api, fetchList]);

  const DATA = useMemo(() => {
    let _data = fetchData;

    if (data) {
      _data = data;
    }

    return _data.map((item, idx) => ({
      ...item,
      number: (currentPage - 1) * pageSize + idx + 1,
    }));
  }, [data, fetchData, currentPage, pageSize]);

  const COLUMNS = GetColumns({
    columns: columns.filter((col) => !col.hideFromTable),
    actionHeader,
    actions,
    noActions,
    actionsHandler,
    rowOnClick,
  });

  useEffect(() => {
    const _pinnedColumns = { left: [], right: [] };

    COLUMNS.map((col) => {
      if (col?.pinningSide === 'right') {
        _pinnedColumns.right.push(col.accessorKey);
      }

      if (col?.pinningSide === 'left') {
        _pinnedColumns.left.push(col.accessorKey);
      }
    });

    setPinnedColumns(_pinnedColumns);
  }, []);

  const isPinnedColumn = (cell, side = 'right') => {
    if (
      cell?.id &&
      (pinnedColumns.left.length > 0 || pinnedColumns.right.length > 0)
    ) {
      if (side === 'left' && pinnedColumns.left.includes(cell.id)) {
        return 'sticky left-0 drop-shadow-tbl_right';
      }

      if (side === 'right' && pinnedColumns.right.includes(cell.id)) {
        return 'sticky right-0 drop-shadow-tbl_left';
      }
    }
  };

  const FOR_FILTER = useReactTable({ data: DATA, columns });

  const TABLE = useReactTable({
    data: DATA,
    columns: COLUMNS,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      columnPinning: pinnedColumns,
      sorting: dataSorting,
    },
    onSortingChange: setDataSorting,
  });

  const sortClickHandler = (key, getToggleSortingHandler) => {
    if (data) {
      getToggleSortingHandler && getToggleSortingHandler();
    } else {
      let type;

      if (!sortingCol[key]) {
        type = 'asc';
      }

      if (sortingCol[key] === 'asc') {
        type = 'desc';
      }

      if (sortingCol[key] === 'desc') {
        type;
      }

      setSortingCol({ [key]: type });
    }
  };

  const downloadHandler = () => {
    const params = getParamsTable({
      customQuery,
      filterMap,
      sortingCol,
      currentPage,
      pageSize,
      noParams,
      noPagination: true,
    });

    if (downloadTitle) {
      callGetExcelInstance(`${api}${params}`)
        .then((res) => {
          if (res) {
            const blob = new Blob([res.data], {
              type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            });

            saveAs(
              blob,
              `${downloadTitle} (${moment().format(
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

  const rowOnClickHandler = (data, key) => {
    if (rowOnClick && key !== 'action') {
      rowOnClick(data);
    }
  };

  const pageSizeOnChange = (e) => {
    const { value } = e.target;
    const _totalPages = Math.ceil(totalCount / value);

    if (currentPage > _totalPages) {
      setCurrentPage(_totalPages);
    }

    setPageSize(value);
  };

  return (
    <div>
      <Filters
        TABLE={FOR_FILTER}
        filterMap={filterMap}
        noFilter={noFilter}
        createButtonText={createButtonText}
        downloadTitle={downloadTitle}
        otherButtons={otherButtons}
        setFilterMap={setFilterMap}
        downloadHandler={downloadHandler}
        createHandler={createHandler}
      />

      <div className='relative rounded-4.5'>
        {loading && (
          <div className='absolute w-full h-full flex justify-center items-center rounded-4.5 bg-gray-400/20 backdrop-blur-[1px]'>
            <span className='load_spinner w-6' />
          </div>
        )}

        <div
          className={[
            'overflow-auto border',
            DATA?.length > 0 ? 'rounded-4.5' : 'rounded-t-4.5',
          ].join(' ')}
        >
          <table className='w-full border-collapse text-small'>
            <thead>
              {TABLE.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={createUUID()}
                      className={[
                        'bg-[#e0d2fc] first-of-type:border-l-0 font-medium p-2',
                        header.column.id === 'number' ? 'w-12 text-center' : '',
                        isPinnedColumn(header.column, 'left'),
                        isPinnedColumn(header.column) ?? 'border-l',
                      ].join(' ')}
                      colSpan={header.colSpan}
                    >
                      <button
                        className={[
                          'text_btn mx-auto',
                          header.column.columnDef?.shownSort
                            ? ''
                            : 'hover:cursor-default hover:text-dark',
                        ].join(' ')}
                        onClick={() =>
                          header.column.columnDef?.shownSort &&
                          sortClickHandler(header.id)
                        }
                      >
                        {header.isPlaceholder ||
                          flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}

                        {header.column.columnDef?.shownSort && (
                          <div className='flex flex-col'>
                            <FaCaretUp
                              className={[
                                '-my-[2.4px] text-sm',
                                sortingCol[header.id] === 'asc'
                                  ? 'text-blue-500'
                                  : 'text-gray-400',
                              ].join(' ')}
                            />

                            <FaCaretDown
                              className={[
                                '-my-[2.4px] text-sm',
                                sortingCol[header.id] === 'desc'
                                  ? 'text-blue-500'
                                  : 'text-gray-400',
                              ].join(' ')}
                            />
                          </div>
                        )}
                      </button>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            <tbody>
              {TABLE.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className={[
                    'group bg-white last-of-type:border-b-0',
                    isPinnedColumn(row, 'left') ?? 'border-b',
                    isPinnedColumn(row) ?? 'border-b',
                  ].join(' ')}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className={[
                        'text-nowrap first-of-type:border-l-0 p-2',
                        cell.column.id === 'number' ? 'w-12 text-center' : '',
                        isPinnedColumn(cell.column, 'left')
                          ? `${isPinnedColumn(cell.column, 'left')} bg-white`
                          : '',
                        isPinnedColumn(cell.column)
                          ? `${isPinnedColumn(cell.column)} bg-white`
                          : 'border-l',
                        rowOnClick
                          ? 'cursor-pointer group-active:text-white group-hover:bg-[#e8e4f6]'
                          : 'cursor-default group-hover:bg-gray-100',
                      ].join(' ')}
                      onClick={() =>
                        rowOnClickHandler(row.original, cell.column.id)
                      }
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {DATA?.length > 0 || (
          <center className='border rounded-b-4.5 text-sm p-2'>
            {getIfEmpty()}
          </center>
        )}
      </div>

      {noPagination || (
        <div className='flex justify-end items-center gap-2 sm:gap-4 mt-3'>
          <p className='text-sm text-nowrap'>Нийт: {totalCount}</p>

          <div className='flex gap-4'>
            <div className='rct_paginate'>
              <Pagination
                current={currentPage}
                total={totalPages}
                onPageChange={setCurrentPage}
                maxWidth={100}
                // previousLabel={<ChevronArrow rotate='left' />}
                // nextLabel={<ChevronArrow />}
                previousLabel='Өмнөх'
                nextLabel='Дараах'
              />
            </div>

            <select
              className='hidden sm:block cursor-pointer w-fit border hover:border hover:border-primary px-1'
              value={pageSize}
              onChange={pageSizeOnChange}
            >
              {[5, 10, 25, 50, 100, 500, 1000, 5000].map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default Table;
