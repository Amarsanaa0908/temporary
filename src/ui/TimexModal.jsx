import Modal from 'react-minimal-modal';
import { CloseIcon } from '@/utils/icons';

const TimexModal = ({
  title = '',
  width,
  open,
  okText = 'Хадгалах',
  cancelText = 'Болих',
  enableForm = false,
  noCloseIcon = false,
  widthFit = false,
  noSpace = false,
  scrolling = false,
  onOK,
  onCancel,
  onClose,
  children,
}) => {
  const Wrapper = enableForm ? 'form' : 'div';

  const closeHandler = () => {
    if (onClose) {
      onClose();
    }
  };

  const okHandler = () => {
    enableForm || onOK();
  };

  return (
    <Modal
      className={[
        scrolling ? 'overflow-scroll' : 'overflow-visible',
        widthFit ? '!max-w-fit' : '',
        noSpace ? '!p-0 !bg-transparent !border-none' : '',
      ].join(' ')}
      title={title}
      width={width}
      animation='slide'
      open={open}
      hideIcon
      onClose={closeHandler}
    >
      {noCloseIcon || (
        <button
          className='normal_btn h-auto p-2 rounded-full border-none'
          onClick={closeHandler}
          style={{ position: 'absolute', top: 16, right: 20 }}
        >
          <CloseIcon />
        </button>
      )}

      <Wrapper
        className={[
          enableForm ? 'flex flex-col gap-3' : '',
          scrolling ? 'pb-4' : '',
        ].join(' ')}
        onSubmit={onOK}
      >
        {children}

        {(onOK || onCancel) && (
          <div
            className={['flex gap-4', enableForm ? 'mt-2' : 'mt-4'].join(' ')}
          >
            {onCancel && (
              <button
                className='normal_btn w-full'
                type='button'
                onClick={onCancel}
              >
                {cancelText}
              </button>
            )}

            {onOK && (
              <button
                className='w-full'
                type={enableForm ? 'submit' : 'button'}
                onClick={okHandler}
              >
                {okText}
              </button>
            )}
          </div>
        )}
      </Wrapper>
    </Modal>
  );
};

export default TimexModal;
