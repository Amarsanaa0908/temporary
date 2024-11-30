'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  useReactTable,
  flexRender,
  getCoreRowModel,
} from '@tanstack/react-table';
import { FaCaretUp, FaCaretDown } from 'react-icons/fa6';
import { FiPlusCircle } from 'react-icons/fi';
import Pagination from 'react-responsive-pagination';
import { getIfEmpty, getParamsTable } from '@/lib/helper';
import { ChevronArrow } from '@/utils/icons';
import { callGetList } from '@/axios/api';
import { GetColumns } from './columns';
import Filters from './Filters';

const Table = ({
  api = '',
  customQuery = '',
  data,
  columns = [],
  /* ===== columns =====================
    - accessorKey !* REQUIRED *!
    - accessorFilterKey
    - header !* REQUIRED *!
    - parentCell
    - enableColumnFilter
    - shownSort
    - hideFromTable
    - filterType !* DEFAULT IS TEXT *!
    - optionAPI || optionItems 
  =================================== */
  loading,
  actionHeader = 'Үйлдэл',
  createButtonText = (
    <>
      <FiPlusCircle /> Нэмэх
    </>
  ),
  actions = [],
  /* ===== actions =======
    - key
    - icon
    - label 
   ==================== */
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
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(rowCount);
  const [totalCount, setTotalCount] = useState(null);
  const [totalPages, setTotalPages] = useState(null);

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

  const FOR_FILTER = useReactTable({ data: DATA, columns });

  const TABLE = useReactTable({
    data: DATA,
    columns: COLUMNS,
    getCoreRowModel: getCoreRowModel(),
  });

  const sortClickHandler = (key) => {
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
      {noFilter || (
        <Filters
          TABLE={FOR_FILTER}
          filterMap={filterMap}
          setFilterMap={setFilterMap}
        />
      )}

      {createHandler && (
        <button
          className='gap-1 ml-auto mb-3'
          onClick={createHandler}
        >
          {createButtonText}
        </button>
      )}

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
            <thead className='bg-primary/10'>
              {TABLE.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className='font-medium border-r last-of-type:border-r-0 border-r-gray-300 p-2'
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
                    'group border-b last-of-type:border-b-0',
                    rowOnClick
                      ? 'cursor-pointer active:text-white hover:bg-primary/10'
                      : 'cursor-default hover:bg-gray-100/65',
                  ].join(' ')}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className={[
                        'text-nowrap border-r last-of-type:border-r-0 p-2',
                        cell.column.id === 'number' ? 'w-12 text-center' : '',
                        cell.column.id === 'action'
                          ? 'group-hover:bg-gray-100/65'
                          : '',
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
        <div className='flex justify-between items-center gap-2 sm:gap-4 mt-3'>
          <p className='text-sm text-nowrap'>Нийт: {totalCount}</p>

          <div className='flex gap-4'>
            <div className='rct_paginate'>
              <Pagination
                current={currentPage}
                total={totalPages}
                onPageChange={setCurrentPage}
                maxWidth={100}
                previousLabel={<ChevronArrow rotate='left' />}
                nextLabel={<ChevronArrow />}
              />
            </div>

            <select
              className='hidden sm:block cursor-pointer w-fit px-1'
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
