'use client';

import { useState } from 'react';
import { AiOutlineEye } from 'react-icons/ai';
import { Table } from '@/ui';
import { employeeC } from '@/lib/TableColumns/Admin/User/employeeC';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import Info from '@/components/Modals/Settings/EmployeeList/Info';
import Action from '@/components/Modals/Settings/EmployeeList/Action';

const List = ({ setStepDone }) => {
  const { showAlert } = useAlert();

  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState();
  const [openInfo, setOpenInfo] = useState(false);
  const [actionType, setActionType] = useState('');
  const [openAction, setOpenAction] = useState(false);

  const createHandler = () => {
    setData('');
    setActionType('нэмэх');
    setOpenAction(true);
  };

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'INFO':
        setData(data);
        setOpenInfo(true);
        break;

      case 'EDIT':
        let services = {};

        for (const service of data.services) {
          services[service.id] = service.durationCode;
        }

        const DATA = { ...data, services };
        setData(DATA);

        setActionType('засах');
        setOpenAction(true);
        break;

      case 'DELETE':
        showAlert({
          content: (
            <p>
              Та "<b>{data.nickname}</b>" ажилтанг устгах гэж байна!
            </p>
          ),
          yesText: 'Устгах',
          noText: 'Хаах',
          borderColor: 'red',
          onYes: async () => {
            setIsLoading(true);

            await callDelete(`${apiList.employee}/?id=${data.id}`);

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <>
      <Info
        data={data}
        open={openInfo}
        setOpen={setOpenInfo}
      />

      <Action
        data={data}
        type={actionType}
        open={openAction}
        setIsLoading={setIsLoading}
        setOpen={setOpenAction}
        setStepDone={setStepDone}
      />

      <Table
        api='/employee/list'
        columns={employeeC()}
        loading={isLoading}
        actions={[
          { key: 'INFO', icon: <AiOutlineEye />, label: 'Ажилтаны мэдээлэл' },
          { key: 'EDIT' },
          { key: 'DELETE' },
        ]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default List;
