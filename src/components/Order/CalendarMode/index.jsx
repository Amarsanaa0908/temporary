import OrdersByMonth from './OrdersByMonth';

const CalendarMode = ({
  calendarSize,
  isLoading,
  employeesData,
  ordersData,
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
    ''
    // <OrdersByDay
    //   isLoading={isLoading}
    //   calendarSize={calendarSize}
    //   employeesData={employeesData}
    //   ordersData={ordersData}
    //   startDate={startDate}
    //   setIsLoading={setIsLoading}
    //   setIsCanceling={setIsCanceling}
    //   showMemoModal={showMemoModal}
    //   showCreateDrawer={showCreateDrawer}
    // />
  );
};

export default CalendarMode;
