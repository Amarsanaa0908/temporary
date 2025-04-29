'use client';

import { useEffect, useState } from 'react';
import { USER_ROLES } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { Photo, Select, Table } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { timetableC } from '@/lib/TableColumns/Admin/User/timetableC';
import { apiList, callGet } from '@/axios/api';
import ActionTimes from '@/components/Modals/Settings/Timetable/ActionTimes';

const TimetableTab = () => {
  const { userInfo } = useMainContext();
  const IS_CEO = getUserRole() === USER_ROLES.individual;

  const [isLoading, setIsLoading] = useState(false);
  const [openEdit, setEditOpen] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [choseEmployee, setChoseEmployee] = useState('');
  const [hasTimetable, setHasTimetable] = useState(false);

  useEffect(() => {
    if (!IS_CEO) {
      callGet(
        `${apiList.employee}/list?sort=nickname&filters=[["active","true"]`
      ).then((res) => {
        if (res?.items?.length > 0) {
          setEmployees(res.items);
        }
      });
    }
  }, [IS_CEO]);

  useEffect(() => {
    setIsLoading(true);

    let idEndPoint = '';

    if (!IS_CEO || choseEmployee) {
      idEndPoint = `?id=${choseEmployee}`;
    }

    callGet(`/timetable${idEndPoint}`).then((res) => {
      if (res?.items?.length > 0) {
        setHasTimetable(true);
      }

      setIsLoading(false);
    });
  }, [IS_CEO, choseEmployee]);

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
    <div>
      <ActionTimes
        isCEO={IS_CEO}
        employeeID={choseEmployee}
        open={openEdit}
        setIsLoading={setIsLoading}
        setOpen={setEditOpen}
      />

      <div className='flex justify-between mb-4.5'>
        {IS_CEO ? (
          <div />
        ) : (
          <Select
            options={getEmployeeOptions()}
            value={choseEmployee}
            widthFit
            onChange={(sel) => setChoseEmployee(sel && sel.value)}
          />
        )}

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
