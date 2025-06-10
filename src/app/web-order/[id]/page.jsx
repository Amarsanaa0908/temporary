import WebOrder from './WebOrder';

const title = 'Захиалга өгөх';
export const metadata = { title };

const WebOrderPage = ({ params }) => {
  return (
    <WebOrder
      id={params?.id}
      title={title}
    />
  );
};

export default WebOrderPage;
