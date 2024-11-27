import { Table } from '@/ui';
import { employeeInvitedC } from '@/lib/TableColumns/employeeInvitedC';

const Invited = () => {
  return (
    <Table
      api='/employee/invited'
      columns={employeeInvitedC}
    />
  );
};

export default Invited;
