'use client';

import { useEffect, useState } from 'react';
import { Photo } from '@/ui';
// import { UsersIcon } from '@/utils/icons';
import { useBookingContext } from '@/context/BookingContext';
import BookingLayout from '@/layouts/BookingLayout';

const Employees = () => {
  const {
    states: { chosenEmployee },
    setters: { setChosenEmployee },
    fetchers: { fetchEmployeeServices },
  } = useBookingContext();

  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployeeServices(setEmployees);
  }, []);

  const ItemWrapper = ({ children, chosen }) => (
    <button
      className={[
        'normal_btn !text-dark !shadow-none w-44 sm:w-48 h-40 sm:h-44 flex-col gap-2 transition-transform duration-300 hover:scale-110 hover:outline-gray-100',
        chosenEmployee.id === chosen.id ? '!outline-primary' : '',
      ].join(' ')}
      onClick={() => setChosenEmployee(chosen)}
    >
      {children}
    </button>
  );

  return (
    <BookingLayout
      title='Ажилтан сонгох'
      nextPage='services'
    >
      <div className='flex justify-evenly lg:justify-start flex-wrap gap-8 mx-auto'>
        {/* <ItemWrapper chosen={{ id: 'anyone' }}>
          <div className='w-16 h-16 flex justify-center items-center bg-gray-200 rounded-full'>
            <UsersIcon />
          </div>

          <b className='leading-none'>
            Хэн ч байж <br /> болно
          </b>
        </ItemWrapper> */}

        {employees?.length > 0 &&
          employees.map((employee) => (
            <ItemWrapper
              key={employee.id}
              chosen={employee}
            >
              <Photo
                className='w-16 h-16'
                image={employee.profileImg}
                avatar
              />

              <div>
                <b>{employee.employeeNickname}</b>
                <p className='leading-none text-gray-500 text-wrap text-sm'>
                  {employee.profession ? employee.profession : 'Ажилтан'}
                </p>
              </div>
            </ItemWrapper>
          ))}
      </div>
    </BookingLayout>
  );
};

export default Employees;
