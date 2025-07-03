import { Tabs } from '@/ui';
import TimetableTab from './TimetableTab';
import Vacation from './Vacation';
import EmployeeVacation from './EmployeeVacation';

const Timetable = ({ isCEO }) => {
  const TAB_DATAS = [
    {
      title: 'Цагийн хуваарь',
      content: <TimetableTab />,
    },
    {
      title: 'Амралт',
      content: <Vacation />,
    },
    {
      title: 'Ажилчдын амралт',
      content: <EmployeeVacation />,
    },
  ];

  if (isCEO) {
    TAB_DATAS.pop();
  }

  return <Tabs tabs={TAB_DATAS} />;
};

export default Timetable;
