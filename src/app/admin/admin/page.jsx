import Admin from './Admin';

const title = 'Админ хэрэглэгч';
export const metadata = { title };

const AdminPage = () => {
  return <Admin title={title} />;
};

export default AdminPage;
