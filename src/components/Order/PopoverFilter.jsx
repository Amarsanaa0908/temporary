import { useEffect, useState } from 'react';
import { TbFilterSearch } from 'react-icons/tb';
import { Checkbox, Collapse, Photo, Popover } from '@/ui';
import { apiList, callGet } from '@/axios/api';

const PopoverFilter = ({
  filterService,
  hideService,
  setFilterEmployees,
  setFilterService,
  setIsLoading,
}) => {
  const [employees, setEmployees] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    callGet(
      `${apiList.employee}/list?sort=nickname&filters=[["active","true"]]`
    ).then((res) => {
      if (res?.items?.length > 0) {
        const { items } = res;
        const _data = items.map((item) => ({ ...item, checked: true }));

        setEmployees(_data);
        setFilterEmployees(items.map((item) => item.id));
      }
    });

    if (!hideService) {
      callGet(
        `${apiList.service}/list?sort=name&filters=[["isActive","true"]]`
      ).then((res) => {
        if (res?.items?.length > 0) {
          const { items } = res;

          setServices(items);
        }
      });
    }
  }, []);

  const employeesOnChange = (e) => {
    if (e.target.value) {
      setIsLoading(true);

      const { checked, value } = e.target;

      const updated = employees.map((employee) =>
        employee.id === value ? { ...employee, checked } : employee
      );

      setEmployees(updated);

      const checkedIDs = updated
        .filter((item) => item.checked)
        .map((item) => item.id);

      setFilterEmployees(checkedIDs);
    }
  };

  const servicesOnChange = (e) => {
    if (e.target.value) {
      setIsLoading(true);

      const { checked, value } = e.target;

      if (checked) {
        setFilterService(value);
      } else {
        setFilterService('');
      }
    }
  };

  return (
    <Popover
      content={
        <button className='px-[6px]'>
          <TbFilterSearch size={20} />
        </button>
      }
    >
      <div className='w-48 flex flex-col gap-2 px-4.5'>
        <Collapse
          title='Ажилчид'
          opened
        >
          <div className='flex flex-col gap-2'>
            {employees?.length > 0 &&
              employees.map((employee) => (
                <Checkbox
                  key={employee.id}
                  value={employee.id}
                  name={employee.id}
                  checked={employee.checked}
                  onChange={employeesOnChange}
                >
                  <div className='flex items-center gap-2 ml-1'>
                    <Photo
                      width={36}
                      height={36}
                      image={employee?.profileImg}
                      defaultImage='/images/default_avatar.svg'
                      rounded
                    />

                    {employee?.nickname}
                  </div>
                </Checkbox>
              ))}
          </div>
        </Collapse>

        {hideService || (
          <Collapse
            title='Үйлчилгээ'
            opened
          >
            <div className='flex flex-col gap-2'>
              {services?.length > 0 &&
                services.map((service) => (
                  <Checkbox
                    key={service.id}
                    value={service.id}
                    name={service.id}
                    checked={service.id === filterService}
                    onChange={servicesOnChange}
                  >
                    {service?.name}
                  </Checkbox>
                ))}
            </div>
          </Collapse>
        )}
      </div>
    </Popover>
  );
};

export default PopoverFilter;
