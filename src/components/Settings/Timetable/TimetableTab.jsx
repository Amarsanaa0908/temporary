'use client';

import { useEffect, useState } from 'react';
import { Photo, Select, Table } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { timetableC } from '@/lib/TableColumns/Admin/User/timetableC';
import { apiList, callGet } from '@/axios/api';
import EditTimes from '@/components/Modals/Settings/Timetable/EditTimes';

const TimetableTab = () => {
  const { userInfo } = useMainContext();

  const [isLoading, setIsLoading] = useState(false);
  const [openEdit, setEditOpen] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [choseEmployee, setChoseEmployee] = useState('');

  useEffect(() => {
    callGet(
      `${apiList.employee}/list?sort=nickname&filters=[["active","true"]`
    ).then((res) => {
      if (res?.items?.length > 0) {
        setEmployees(res.items);
      }
    });
  }, []);

  const getEmployeeOptions = () => {
    const options = [];

    options.push({
      value: '',
      label: (
        <div className='flex items-center gap-2'>
          <Photo
            width={20}
            height={20}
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
                width={20}
                height={20}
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
      <EditTimes
        open={openEdit}
        setIsLoading={setIsLoading}
        setOpen={setEditOpen}
      />

      <div className='flex justify-between'>
        <Select
          options={getEmployeeOptions()}
          value={choseEmployee}
          hiddenClear
          widthFit
          onChange={(sel) => setChoseEmployee(sel && sel.value)}
        />

        <button onClick={() => setEditOpen(true)}>Засах</button>
      </div>

      <Table
        api='/timetable'
        customQuery={`&id=${choseEmployee}`}
        columns={timetableC}
        loading={isLoading}
        noFilter
        noPagination
      />
    </div>
  );
};
export default TimetableTab;
