import Employees from './Employees';

const title = 'Ажилтан сонгох';
export const metadata = { title };

const WebEmployeesPage = () => {
  return <Employees title={title} />;
};

export default WebEmployeesPage;
