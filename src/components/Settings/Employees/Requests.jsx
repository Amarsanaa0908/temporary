import { Table } from '@/ui';
import { employeeInvitedC } from '@/lib/TableColumns/employeeInvitedC';

const Requests = () => {
  return (
    <Table
      api='/employee/invited'
      columns={employeeInvitedC}
    />
  );
};

export default Requests;
