import Box from '@/utils/Box';
import AdminLayout from './AdminLayout';

const DashboardLayout = ({ children, title, firstName, subtitle }) => {
  return (
    <AdminLayout>
      <Box
        title={
          <span className='flex flex-wrap gap-1'>
            {'👋 ' + title}
            {firstName && ','}
            {firstName && (
              <span className='flex gap-1'>
                <p className='bg-[linear-gradient(180deg,#b947ff,#4a19d6,#33b3ca)] bg-clip-text text-transparent'>
                  {String(firstName).toUpperCase()}
                </p>
              </span>
            )}
          </span>
        }
        subtitle={subtitle}
      >
        {children}
      </Box>
    </AdminLayout>
  );
};

export default DashboardLayout;
