import { useEffect, useState } from 'react';
import { TbFilterSearch } from 'react-icons/tb';
import { Checkbox, Collapse, Photo, Popover } from '@/ui';
import { apiList, callGet } from '@/axios/api';
import { useOrderContext } from '@/context/OrderContext';

const FilterPopover = ({ hideService }) => {
  const {
    states: { isCEO, filterService },
    setters: { setIsLoading, setFilterEmployees, setFilterService },
  } = useOrderContext();

  const [employees, setEmployees] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    isCEO ||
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

    if (isCEO || !hideService) {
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
      <div className='min-w-48 h-full flex flex-col gap-3 px-3 py-1'>
        {isCEO || (
          <Collapse
            title='Ажилчид'
            opened
          >
            <div className='flex flex-col gap-3'>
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
                        className='w-8 h-8'
                        image={employee?.profileImg}
                        avatar
                      />

                      {employee?.nickname}
                    </div>
                  </Checkbox>
                ))}
            </div>
          </Collapse>
        )}

        {(hideService && !isCEO) || (
          <Collapse
            title='Үйлчилгээ'
            opened
          >
            <div className='flex flex-col gap-3'>
              {services?.length > 0 &&
                services.map((service) => (
                  <Checkbox
                    key={service.id}
                    value={service.id}
                    name={service.id}
                    checked={service.id === filterService}
                    onChange={servicesOnChange}
                  >
                    <p className='whitespace-nowrap'>{service?.name}</p>
                  </Checkbox>
                ))}
            </div>
          </Collapse>
        )}
      </div>
    </Popover>
  );
};

export default FilterPopover;
