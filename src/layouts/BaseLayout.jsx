import Header from '@/utils/Header';
import Footer from '@/utils/Footer';

const BaseLayout = ({
  children,
  onGuest = false,
  onFreePromo = false,
  shownBackground = false,
}) => {
  return (
    <main className='base_layout'>
      <Header
        onGuest={onGuest}
        onFreePromo={onFreePromo}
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

      {onGuest || <Footer />}
    </main>
  );
};

export default BaseLayout;
