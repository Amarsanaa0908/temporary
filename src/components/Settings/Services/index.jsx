import { Tabs } from '@/ui';
import List from './List';
import Bundle from './Bundle';

const Services = ({ isCEO }) => {
  const TAB_DATAS = [
    {
      title: 'Үйлчилгээнүүд',
      content: <List />,
    },
    {
      title: 'Багц үйлчилгээнүүд',
      content: <Bundle />,
    },
  ];

  return isCEO ? <List /> : <Tabs tabs={TAB_DATAS} />;
};

export default Services;
