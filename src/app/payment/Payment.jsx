import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import Packages from '@/components/Packages';
import Features from '@/components/Features';
import PaymentConf from '@/components/PackageInfo/PaymentConf';

const Payment = ({ title }) => {
  return (
    <AdminLayout>
      <div className='flex flex-col gap-4.5'>
        <Packages
          title={title}
          subtitle='Та доорх багцуудаас аль нэгийг нь сонгож захиалгын системийг ашиглаарай.'
        />

        <Features />

        <Box
          title='Төлбөрийн түүх'
          noDivider
        >
          <PaymentConf />
        </Box>
      </div>
    </AdminLayout>
  );
};

export default Payment;
