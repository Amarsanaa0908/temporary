import { Table } from '@/ui';
import { branchCompanyC } from '@/lib/TableColumns/Admin/User/branchCompanyC';

const BranchCompany = ({ userID }) => {
  return (
    <Table
      api='/admin/branch'
      customQuery={`&filters=[["parentId","${userID}"]]`}
      columns={branchCompanyC}
      noFilter
    />
  );
};

export default BranchCompany;
