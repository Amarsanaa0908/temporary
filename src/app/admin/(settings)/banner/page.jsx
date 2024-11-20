import Banner from './Banner';

const title = 'Баннер';
export const metadata = { title };

const BannerPage = () => {
  return <Banner title={title} />;
};

export default BannerPage;
