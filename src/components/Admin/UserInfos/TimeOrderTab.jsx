import TimeOrder from '@/components/Settings/TimeOrder';

const TimeOrderTab = ({ userID }) => {
  return (
    <TimeOrder
      role='super_admin'
      id={userID}
    />
  );
};

export default TimeOrderTab;
