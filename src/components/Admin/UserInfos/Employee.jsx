import { Table } from '@/ui';
import { employeeC } from '@/lib/TableColumns/Admin/User/employeeC';

const Employee = ({ userID }) => {
  return (
    <Table
      api='/employee/list'
      customQuery={`&id=${userID}`}
      columns={employeeC()}
    />
  );
};

export default Employee;
