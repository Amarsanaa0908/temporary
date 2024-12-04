import { ChevronDoubleArrow, PencilIcon } from '@/utils/icons';

const Container = ({ children, open, onClick }) => (
  <main
    className={[
      'fixed inset-0 z-modal bg-black bg-opacity-50 transition-opacity',
      open
        ? 'opacity-100 duration-300'
        : 'pointer-events-none opacity-0 duration-500',
    ].join(' ')}
    onClick={onClick}
  >
    <div
      className={[
        'fixed top-0 right-0 bg-white h-full shadow-lg transform transition-transform',
        open ? 'translate-x-0 duration-700' : 'translate-x-full duration-1000',
      ].join(' ')}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  </main>
);

const Drawer = ({
  children,
  title = '',
  open,
  backIcon,
  backText = 'Буцах',
  saveText = 'Хадгалах',
  spaced = false,
  showSaveButton = false,
  onBack,
  onSave,
  onClose,
}) => {
  const backHandler = () => {
    if (onBack) {
      onBack();
    } else {
      onClose();
    }
  };

  return (
    <Container
      open={open}
      onClick={onClose}
    >
      <div className='h-12 flex justify-between items-center border-b px-4'>
        <b className='text-xl'>{title}</b>

        <button
          className='normal_btn h-auto p-0'
          onClick={onClose}
        >
          <ChevronDoubleArrow
            styles='stroke-dark group-hover:stroke-primary'
            size={24}
          />
        </button>
      </div>

      <div
        className='overflow-auto p-4'
        style={{ height: 'calc(100vh - 96px)' }}
      >
        {children}
      </div>

      <div
        className={[
          'border-t px-4',
          spaced ? 'grid grid-cols-2 gap-6' : '',
        ].join(' ')}
      >
        <div className='h-12 flex justify-between items-center'>
          <button
            className='text_btn text-red-500 pl-2 pr-[2px] py-1 hover:bg-red-200/40 hover:text-red-500'
            onClick={backHandler}
          >
            {backText}

            {backIcon ?? (
              <span className='mt-[2px]'>
                <ChevronDoubleArrow
                  rotate='right'
                  styles='stroke-red-500'
                />
              </span>
            )}
          </button>

          {showSaveButton && (
            <button
              className='text_btn gap-2 text-primary p-2 hover:bg-primary/10'
              onClick={onSave}
            >
              <PencilIcon color='var(--primary-color)' /> {saveText}
            </button>
          )}
        </div>
      </div>
    </Container>
  );
};

export default Drawer;
