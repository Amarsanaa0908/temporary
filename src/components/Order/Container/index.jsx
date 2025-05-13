import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import Box from '@/utils/Box';
import { useOrderContext } from '@/context/OrderContext';
import AdminLayout from '@/layouts/AdminLayout';
import CeoVeiw from './CeoVeiw';
import StaffView from './StaffView';

const OrderContainer = ({ title }) => {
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
          <CeoVeiw
            calendarOnChange={calendarOnChange}
            timeFilterOnChange={timeFilterOnChange}
          />
        ) : (
          <StaffView
            calendarOnChange={calendarOnChange}
            timeFilterOnChange={timeFilterOnChange}
          />
        )}
      </Box>
    </AdminLayout>
  );
};

export default OrderContainer;
