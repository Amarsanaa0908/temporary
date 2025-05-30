'use client';

import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import Box from '@/utils/Box';
import { OrderProvider, useOrderContext } from '@/context/OrderContext';
import AdminLayout from '@/layouts/AdminLayout';
import ContentCeo from '@/components/Order/ContentCeo';
import ContentStaff from '@/components/Order/ContentStaff';

const OrderContent = ({ title }) => {
  const {
    constants: { timeMonthLabel },
    states: { isCEO },
    setters: { setIsLoading, setSelectedMonth, setTimeFilter },
  } = useOrderContext();

  const calendarOnChange = (date) => {
    setIsLoading(true);
    setSelectedMonth(date);
  };

  const timeFilterOnChange = (value) => {
    if (value === timeMonthLabel) {
      setTimeFilter(value);
    } else {
      setIsLoading(true);

      setSelectedMonth(moment().format(dateFormats.WITH_TIME));
      setTimeFilter(value);
    }
  };

  return (
    <AdminLayout>
      <Box
        title={title}
        subtitle={`Бүх ${isCEO ? '' : 'ажилтны'} захиалгууд`}
        noBodyPadding
      >
        {isCEO ? (
          <ContentCeo
            calendarOnChange={calendarOnChange}
            timeFilterOnChange={timeFilterOnChange}
          />
        ) : (
          <ContentStaff
            calendarOnChange={calendarOnChange}
            timeFilterOnChange={timeFilterOnChange}
          />
        )}
      </Box>
    </AdminLayout>
  );
};

const Order = ({ title }) => (
  <OrderProvider>
    <OrderContent title={title} />
  </OrderProvider>
);

export default Order;
