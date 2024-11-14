import Info from './Info';

const title = 'Харилцагчийн мэдээлэл';
export const metadata = { title };

const InfoPage = ({ params }) => {
  return (
    <Info
      userID={params?.id}
      title={title}
    />
  );
};

export default InfoPage;
