import { Table } from '@/ui';
import { highlightC } from '@/lib/TableColumns/Admin/Settings/highlightC';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';

const Highlight = ({ title }) => {
  return (
    <AdminLayout>
      <Box
        title={title}
        noDivider
      >
        <Table
          api='/highlight/'
          columns={highlightC}
        />
      </Box>
    </AdminLayout>
  );
};

export default Highlight;
