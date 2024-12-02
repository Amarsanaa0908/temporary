import OrdersByDay from './OrdersByDay';
import OrdersByMonth from './OrdersByMonth';

const CalendarMode = ({
  calendarSize,
  isLoading,
  employees,
  orders,
  startDate,
  selectMonth,
  timeFilter,
  filterEmployees,
  setIsLoading,
  setIsCanceling,
  showMemoModal,
  showCreateDrawer,
}) => {
  return timeFilter === '1month' ? (
    <OrdersByMonth
      isLoading={isLoading}
      selectMonth={selectMonth}
      timeFilter={timeFilter}
      filterEmployees={filterEmployees}
    />
  ) : (
    <OrdersByDay
      isLoading={isLoading}
      calendarSize={calendarSize}
      employees={employees}
      orders={orders}
      startDate={startDate}
      setIsLoading={setIsLoading}
      setIsCanceling={setIsCanceling}
      showMemoModal={showMemoModal}
      showCreateDrawer={showCreateDrawer}
    />
  );
};

export default CalendarMode;
