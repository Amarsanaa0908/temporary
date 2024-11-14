import { Table } from '@/ui';
import { servicesC } from '@/lib/TableColumns/Admin/User/servicesC';

const Services = ({ userID }) => {
  return (
    <Table
      api='/service/list'
      customQuery={`&id=${userID}`}
      columns={servicesC()}
    />
  );
};

export default Services;
