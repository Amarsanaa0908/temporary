'use client';

import { useState } from 'react';
import { LiaNotesMedicalSolid } from 'react-icons/lia';
import { AiOutlineStop } from 'react-icons/ai';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { getOrderCalenderAPI } from '@/lib/helper';
import { Table } from '@/ui';
import { calendarC } from '@/lib/TableColumns/Order/calendarC';
import { useOrderContext } from '@/context/OrderContext';

const TableMode = ({ showMemoModal }) => {
  const {
    states: { isLoading, selectedMonth, filterEmployees, filterService },
    handlers: { handleVisibleDetailDrawer, handleVisibleCancelDrawer },
  } = useOrderContext();

  const getApiURL = () => {
    const dateFormat = moment(selectedMonth).format(dateFormats.WITHOUT_TIME);
    const sinceMonth = `["sinceMonth","${dateFormat}"]`;

    const orderAPI = getOrderCalenderAPI({
      defaultFilter: sinceMonth,
      filterEmployees,
      filterService,
      onTable: true,
    });

    return orderAPI;
  };

  const actionsHandler = (type, data) => {
    switch (type) {
      case 'MEMO':
        showMemoModal(data.id, 'order');
        break;
      case 'EDIT':
        handleVisibleDetailDrawer(data.id);
        break;
      case 'CANCEL':
        handleVisibleCancelDrawer(data.id);
        break;
      default:
        return null;
    }
  };

  return (
    <Table
      api={getApiURL()}
      columns={calendarC}
      loading={isLoading}
      actions={[
        {
          key: 'MEMO',
          icon: <LiaNotesMedicalSolid size={24} />,
          label: 'Тэмдэглэл хийх',
        },
        { key: 'EDIT' },
        { key: 'CANCEL', icon: <AiOutlineStop />, label: 'Цуцлах' },
      ]}
      actionsHandler={actionsHandler}
      noParams
      noFilter
    />
  );
};

export default TableMode;
