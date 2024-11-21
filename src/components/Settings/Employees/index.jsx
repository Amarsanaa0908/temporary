import { Tabs } from '@/ui';
import List from './List';
import Requests from './Requests';

const Employees = () => {
  const TAB_DATAS = [
    {
      title: 'Ажилтны жагсаалт',
      content: <List />,
    },
    {
      title: 'Ажилтан нэмэх хүсэлтүүд',
      content: <Requests />,
    },
  ];

  return <Tabs tabs={TAB_DATAS} />;
};

export default Employees;
