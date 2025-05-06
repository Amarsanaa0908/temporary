'use client';

import { useEffect, useState } from 'react';
import { PiIdentificationCardLight } from 'react-icons/pi';
import { Modal, Table } from '@/ui';
import { getTipAddEmployee } from '@/lib/helper';
import { employeeC } from '@/lib/TableColumns/Admin/User/employeeC';
import { apiList, callDelete } from '@/axios/api';
import Info from '@/components/Modals/Settings/EmployeeList/Info';
import Action from '@/components/Modals/Settings/EmployeeList/Action';
import AddTip from '@/components/Modals/Settings/EmployeeList/AddTip';

const List = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState();
  const [openInfo, setOpenInfo] = useState(false);
  const [actionType, setActionType] = useState('');
  const [shownAction, setShownAction] = useState(false);
  const [neverTip, setNeverTip] = useState(false);
  const [tipStep, setTipStep] = useState(0);
  const [openTip, setOpenTip] = useState(false);
  const [openAction, setOpenAction] = useState(false);

  useEffect(() => {
    if (getTipAddEmployee() === 'YES') {
      setNeverTip(true);
      setIsLoading(false);
    } else {
      setNeverTip(false);
      setIsLoading(false);
    }
  }, [isLoading]);

  const showTip = (action) => {
    setShownAction(action);

    setTipStep(1);
    setOpenTip(true);
  };

  const createHandler = () => {
    setData('');
    setActionType('add');

    if (neverTip) {
      setOpenAction(true);
    } else {
      showTip(true);
    }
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

        setActionType('settings');
        setOpenAction(true);
        break;

      case 'DELETE':
        Modal.warning({
          content: (
            <p>
              Та "<b>{data.nickname}</b>" ажилтанг устгах гэж байна!
            </p>
          ),
          yesOnClick: async (id) => {
            setIsLoading(true);

            await callDelete(`${apiList.employee}/?id=${data.id}`);
            Modal.hide(id);

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <>
      <AddTip
        step={tipStep}
        open={openTip}
        shownAction={shownAction}
        setIsLoading={setIsLoading}
        setOpen={setOpenTip}
        setStep={setTipStep}
        showActionHandler={() => setOpenAction(true)}
      />

      <Action
        data={data}
        type={actionType}
        isLoading={isLoading}
        open={openAction}
        setIsLoading={setIsLoading}
        setOpen={setOpenAction}
      />

      <Info
        data={data}
        open={openInfo}
        setOpen={setOpenInfo}
      />

      <Table
        api='/employee/list'
        columns={employeeC(setIsLoading)}
        loading={isLoading}
        actions={[
          {
            key: 'INFO',
            icon: (
              <PiIdentificationCardLight
                className='-m-[2px]'
                size={22}
              />
            ),
            label: 'Мэдээлэл харах',
          },
          { key: 'EDIT', label: 'Тохиргоо' },
          { key: 'DELETE' },
        ]}
        actionsHandler={actionsHandler}
        createHandler={createHandler}
        otherButtons={[
          { text: 'Заавар', outline: true, onClick: () => showTip(false) },
        ]}
      />
    </>
  );
};

export default List;
