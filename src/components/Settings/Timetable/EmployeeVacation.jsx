'use client';

import { useState } from 'react';
import { AiOutlineStop } from 'react-icons/ai';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { Modal, Table } from '@/ui';
import { employeeVacationC } from '@/lib/TableColumns/Admin/Settings/employeeVacationC';
import ActionEmpVacation from '@/components/Modals/Settings/Timetable/ActionEmpVacation';
import { apiList, callDelete } from '@/axios/api';

const EmployeeVacation = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState();
  const [actionType, setActionType] = useState('');
  const [openAction, setOpenAction] = useState(false);

  const createHandler = () => {
    setData();
    setActionType('нэмэх');
    setOpenAction(true);
  };

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'EDIT':
        const DATA = {
          ...data,
          toDate: [
            moment(data.startDate).format(dateFormats.WITHOUT_TIME),
            moment(data.endDate).format(dateFormats.WITHOUT_TIME),
          ],
        };

        setActionType('засах');
        setData(DATA);
        setOpenAction(true);
        break;

      case 'CANCEL':
        Modal.warning({
          content: 'Цуцлахдаа итгэлтэй байна уу?',
          yesOnClick: async (id) => {
            setIsLoading(true);
            await callDelete(
              `${apiList.vacation}/?employeeId=${data.employeeId}`
            );
            Modal.hide(id);

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <>
      <ActionEmpVacation
        data={data}
        type={actionType}
        open={openAction}
        setIsLoading={setIsLoading}
        setOpen={setOpenAction}
      />

      <Table
        api='/vacation/employee'
        columns={employeeVacationC}
        loading={isLoading}
        noFilter
        noPagination
        actions={[
          { key: 'EDIT' },
          { key: 'CANCEL', icon: <AiOutlineStop />, label: 'Цуцлах' },
        ]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default EmployeeVacation;
