import { Table } from '@/ui';
import { timetableC } from '@/lib/TableColumns/Admin/User/timetableC';

const Timetable = ({ userID }) => {
  return (
    <Table
      api='/timetable'
      customQuery={`&id=${userID}`}
      columns={timetableC}
      noFilter
      noPagination
    />
  );
};

export default Timetable;
