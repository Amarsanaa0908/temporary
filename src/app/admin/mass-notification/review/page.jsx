import Review from './Review';

const title = 'Масс мэдэгдлийн хүсэлт';
export const metadata = { title };

const ReviewPage = () => {
  return <Review title={title} />;
};

export default ReviewPage;
