import { Tabs } from '@/ui';
import TimetableTab from './TimetableTab';
import Vacation from './Vacation';
import EmployeeVacation from './EmployeeVacation';

const Timetable = ({ setStepDone }) => {
  const TAB_DATAS = [
    {
      title: 'Цагийн хуваарь',
      content: <TimetableTab setStepDone={setStepDone} />,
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

  return <Tabs tabs={TAB_DATAS} />;
};

export default Timetable;
