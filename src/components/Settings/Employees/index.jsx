import { Tabs } from '@/ui';
import List from './List';
import Invited from './Invited';

const Employees = () => {
  const TAB_DATAS = [
    {
      title: 'Ажилтны жагсаалт',
      content: <List />,
    },
    {
      title: 'Ажилтан нэмэх хүсэлтүүд',
      content: <Invited />,
    },
  ];

  return <Tabs tabs={TAB_DATAS} />;
};

export default Employees;
