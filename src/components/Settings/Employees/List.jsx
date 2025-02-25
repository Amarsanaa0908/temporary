'use client';

import { useState } from 'react';
import { AiOutlineEye } from 'react-icons/ai';
import { FiPlusCircle } from 'react-icons/fi';
import { Modal, Table } from '@/ui';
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
  const [tipStep, setTipStep] = useState(0);
  const [openTip, setOpenTip] = useState(false);
  const [openAction, setOpenAction] = useState(false);

  const showTip = (action) => {
    setShownAction(action);

    setTipStep(1);
    setOpenTip(true);
  };

  const createHandler = () => {
    setData('');
    setActionType('нэмэх');

    showTip(true);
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
        setOpen={setOpenTip}
        setStep={setTipStep}
        showAction={() => setOpenAction(true)}
      />

      <Action
        data={data}
        type={actionType}
        open={openAction}
        setIsLoading={setIsLoading}
        setOpen={setOpenAction}
      />

      <Info
        data={data}
        open={openInfo}
        setOpen={setOpenInfo}
      />

      <span className='flex gap-3'>
        <button
          className='gap-1'
          onClick={createHandler}
        >
          <FiPlusCircle size={16} /> Нэмэх
        </button>

        <button
          className='normal_btn'
          onClick={() => showTip(false)}
        >
          Заавар
        </button>
      </span>

      <Table
        api='/employee/list'
        columns={employeeC(setIsLoading)}
        loading={isLoading}
        actions={[
          { key: 'INFO', icon: <AiOutlineEye />, label: 'Ажилтны мэдээлэл' },
          { key: 'EDIT' },
          { key: 'DELETE' },
        ]}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default List;
