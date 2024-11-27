'use client';

import { useState } from 'react';
import moment from 'moment';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { dateFormats } from '@/lib/constants';
import { Table } from '@/ui';
import { employeeVacationC } from '@/lib/TableColumns/Admin/Settings/employeeVacationC';
import ActionEmpVacation from '@/components/Modals/Settings/Timetable/ActionEmpVacation';
import { apiList, callDelete } from '@/axios/api';

const EmployeeVacation = () => {
  const { setReload } = useMainContext();
  const { showAlert, hideAlert } = useAlert();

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

      case 'DELETE':
        showAlert({
          content: 'Устгахдаа итгэлтэй байна уу?',
          borderColor: 'red',
          onYes: async () => {
            setReload(true);

            await callDelete(
              `${apiList.vacation}/?employeeId=${data.employeeId}`
            );
            hideAlert();

            setReload(false);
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
        actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default EmployeeVacation;
