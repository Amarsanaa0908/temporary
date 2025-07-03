import MyInfo from './MyInfo';

const title = 'Ерөнхий мэдээлэл';
export const metadata = { title };

const MyInfoPage = () => {
  return <MyInfo title={title} />;
};

export default MyInfoPage;
