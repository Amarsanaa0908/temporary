import { Table } from '@/ui';
import { employeeC } from '@/lib/TableColumns/Admin/User/employeeC';

const List = () => {
  return (
    <Table
      api='/employee/list'
      columns={employeeC()}
    />
  );
};

export default List;
