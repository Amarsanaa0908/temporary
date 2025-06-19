import Header from '@/utils/Header';
import Footer from '@/utils/Footer';

const BaseLayout = ({
  children,
  onFreePromo = false,
  onBooking = false,
  onThanks = false,
  shownBackground = false,
}) => {
  return (
    <main className='base_layout'>
      <Header
        onFreePromo={onFreePromo}
        onBooking={onBooking}
        onThanks={onThanks}
      />

      <div
        className={[
          'min-h-content',
          shownBackground ? 'background_img_2' : '',
        ].join(' ')}
        style={{ gridArea: 'content' }}
      >
        {children}
      </div>

      {onBooking || <Footer />}
    </main>
  );
};

export default BaseLayout;
