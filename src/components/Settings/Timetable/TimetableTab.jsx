'use client';

import { useEffect, useState } from 'react';
import { Photo, Select, Table } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { timetableC } from '@/lib/TableColumns/Admin/User/timetableC';
import { apiList, callGet } from '@/axios/api';
import ActionTimes from '@/components/Modals/Settings/Timetable/ActionTimes';

const TimetableTab = ({ setStepDone }) => {
  const { userInfo } = useMainContext();

  const [isLoading, setIsLoading] = useState(false);
  const [openEdit, setEditOpen] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [choseEmployee, setChoseEmployee] = useState('');
  const [hasTimetable, setHasTimetable] = useState(false);

  useEffect(() => {
    callGet(
      `${apiList.employee}/list?sort=nickname&filters=[["active","true"]`
    ).then((res) => {
      if (res?.items?.length > 0) {
        setEmployees(res.items);
      }
    });
  }, []);

  useEffect(() => {
    setIsLoading(true);

    callGet('/timetable' + (choseEmployee && `?id=${choseEmployee}`)).then(
      (res) => {
        if (res?.items?.length > 0) {
          setHasTimetable(true);
        }

        setIsLoading(false);
      }
    );
  }, [choseEmployee]);

  const getEmployeeOptions = () => {
    const options = [];

    options.push({
      value: '',
      label: (
        <div className='flex items-center gap-2'>
          <Photo
            className='w-5 h-5'
            image={userInfo?.profileImage}
            avatar
          />

          <p>{userInfo?.lastName + ' ' + userInfo?.firstName}</p>
        </div>
      ),
    });

    if (employees.length > 0) {
      employees.map((item) =>
        options.push({
          value: item.id,
          label: (
            <div className='flex items-center gap-2'>
              <Photo
                className='w-5 h-5'
                image={item?.profileImg}
                avatar
              />

              <p>{item?.nickname}</p>
            </div>
          ),
        })
      );
    }

    return options;
  };

  return (
    <div className='flex flex-col gap-4.5'>
      <ActionTimes
        employeeID={choseEmployee}
        open={openEdit}
        setIsLoading={setIsLoading}
        setOpen={setEditOpen}
        setStepDone={setStepDone}
      />

      <div className='flex justify-between'>
        <Select
          options={getEmployeeOptions()}
          value={choseEmployee}
          widthFit
          onChange={(sel) => setChoseEmployee(sel && sel.value)}
        />

        {isLoading || (
          <button onClick={() => setEditOpen(true)}>
            {hasTimetable ? 'Засах' : 'Нэмэх'}
          </button>
        )}
      </div>

      <Table
        api='/timetable'
        customQuery={choseEmployee && `id=${choseEmployee}`}
        columns={timetableC}
        loading={isLoading}
        noFilter
        noPagination
      />
    </div>
  );
};
export default TimetableTab;
