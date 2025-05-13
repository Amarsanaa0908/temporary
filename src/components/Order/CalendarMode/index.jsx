import { useOrderContext } from '@/context/OrderContext';
import OrdersByDay from './OrdersByDay';
import OrdersByMonth from './OrdersByMonth';

const CalendarMode = ({
  isByWeek,
  ceoSelectedWeek,
  showMemoModal,
  showAddCeoMeet,
}) => {
  const {
    states: { isCEO, timeFilter },
  } = useOrderContext();

  const calendarMode = (
    <OrdersByDay
      isByWeek={isByWeek}
      ceoSelectedWeek={ceoSelectedWeek}
      showMemoModal={showMemoModal}
      showAddCeoMeet={showAddCeoMeet}
    />
  );

  if (isCEO) {
    return calendarMode;
  }

  return timeFilter === '1month' ? (
    <div className='px-4.5 pb-4.5'>
      <OrdersByMonth />
    </div>
  ) : (
    calendarMode
  );
};

export default CalendarMode;
