import { Table } from '@/ui';
import { memoC } from '@/lib/TableColumns/Admin/User/memoC';

const Memo = ({ userID }) => {
  return (
    <Table
      api='/admin/status/history'
      customQuery={`&id=${userID}`}
      columns={memoC}
      noFilter
      noPagination
    />
  );
};

export default Memo;
