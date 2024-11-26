import Packages from '@/components/Packages';
import AdminLayout from '@/layouts/AdminLayout';

const Package = ({ title }) => {
  return (
    <AdminLayout>
      <Packages
        role='super_admin'
        title={title}
        subtitle='Багцын үнэ болон хямдралыг удирдах хэсэг'
      />
    </AdminLayout>
  );
};

export default Package;
