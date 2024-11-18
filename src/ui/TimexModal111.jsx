'use client';

import { useEffect } from 'react';
import { CloseIcon } from '@/utils/icons';

const Modal = ({
  title = '',
  width = 400,
  open,
  okText = 'Хадгалах',
  cancelText = 'Болих',
  enableForm = false,
  noCloseIcon = false,
  widthFit = false,
  onOK,
  onCancel,
  onClose,
  children,
}) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const Wrapper = enableForm ? 'form' : 'div';

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closeHandler();
    }
  };

  const closeHandler = () => {
    if (onClose) {
      onClose();
    }
  };

  const okHandler = () => {
    if (enableForm) {
      onOK();
      return;
    }

    onOK();
  };

  return (
    open && (
      <div
        onClick={handleOverlayClick}
        className='fixed z-modal inset-0 bg-gray-500/50 flex justify-center items-center'
      >
        <div
          className='relative bg-white rounded-xl p-4'
          style={{ width: widthFit ? 'auto' : width }}
        >
          {noCloseIcon || (
            <button
              className='normal_btn absolute top-2 right-2 h-auto p-2 rounded-full border-none'
              onClick={closeHandler}
            >
              <CloseIcon />
            </button>
          )}

          <h2 className='font-semibold mb-2'>{title}</h2>

          <Wrapper
            className={enableForm ? 'flex flex-col gap-3' : ''}
            onSubmit={onOK}
          >
            {children}

            {(onOK || onCancel) && (
              <div
                className={[
                  'grid gap-3',
                  enableForm ? 'mt-2' : 'mt-4',
                  onOK && onCancel ? 'grid-cols-2' : 'grid-cols-1',
                ].join(' ')}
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
        </div>
      </div>
    )
  );
};

export default Modal;
