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
  showMemoModal,
}) => {
  return timeFilter === '1month' ? (
    <div className='px-4.5 pb-4.5'>
      <OrdersByMonth
        isLoading={isLoading}
        selectMonth={selectMonth}
        timeFilter={timeFilter}
        filterEmployees={filterEmployees}
      />
    </div>
  ) : (
    <OrdersByDay
      isLoading={isLoading}
      calendarSize={calendarSize}
      employees={employees}
      orders={orders}
      startDate={startDate}
      setIsLoading={setIsLoading}
      showMemoModal={showMemoModal}
    />
  );
};

export default CalendarMode;
