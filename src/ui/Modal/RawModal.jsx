'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CloseIcon } from '@/utils/icons';

export const RawModal = (props) => {
  const {
    children,
    zIndex,
    width,
    icon,
    title,
    open,
    okText,
    cancelText,
    isLoading,
    confirmModal,
    warningModal,
    errorModal,
    noCloseIcon,
    widthFit,
    noPadding,
    enableForm,
    onOK,
    onCancel,
    onClose,
  } = props;

  useEffect(() => {
    if (open) {
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = 'auto';
    }

    // return () => (document.documentElement.style.overflow = '');
  }, [open]);

  const Wrapper = enableForm ? 'form' : 'div';

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closeHandler();
    }
  };

  const closeHandler = () => {
    if (onClose) onClose();
  };

  const okHandler = () => {
    if (!enableForm) onOK();
  };

  const element = (
    <div
      className='fixed inset-0 overflow-x-hidden overflow-y-auto flex justify-center bg-gray-500/30 backdrop-blur-[2px]'
      style={{ zIndex: zIndex }}
      onClick={handleOverlayClick}
    >
      <div
        className='p-4.5 my-auto'
        style={{
          width: widthFit ? 'auto' : width,
        }}
      >
        <div
          className={[
            'relative flex gap-4',
            confirmModal ? 'border-green-500' : '',
            warningModal ? 'border-orange-400' : '',
            errorModal ? 'border-red-500' : '',
            noPadding ? '' : 'bg-white border-2 rounded-xl px-4 py-3',
          ].join(' ')}
        >
          {icon && <span className='min-w-fit mt-1'>{icon}</span>}

          <div
            className={[
              'w-full flex flex-col',
              confirmModal || warningModal || errorModal ? 'gap-1' : 'gap-2',
            ].join(' ')}
          >
            <div className='flex justify-between items-center gap-4.5'>
              {title ? (
                <b
                  className={[
                    'sm:text-lg',
                    confirmModal || warningModal || errorModal
                      ? 'sm:text-base'
                      : '',
                  ].join(' ')}
                >
                  {title}
                </b>
              ) : (
                <div />
              )}

              {noCloseIcon || (
                <button
                  className='normal_btn h-auto p-2 rounded-full border-none'
                  onClick={closeHandler}
                >
                  <CloseIcon color='red' />
                </button>
              )}
            </div>

            <Wrapper
              className={enableForm ? 'flex flex-col gap-3' : ''}
              onSubmit={onOK}
            >
              {children}

              {(onOK || onCancel) && (
                <div
                  className={[
                    'flex gap-4',
                    enableForm ? 'mt-2' : 'mt-6',
                    confirmModal || warningModal || errorModal
                      ? 'justify-end'
                      : '',
                  ].join(' ')}
                >
                  {onCancel && (
                    <button
                      className={[
                        'normal_btn',
                        confirmModal || warningModal || errorModal
                          ? ''
                          : 'w-full',
                        confirmModal
                          ? 'text-green-500 hover:border-green-500 hover:text-green-500'
                          : '',
                        warningModal
                          ? 'text-orange-400 hover:border-orange-400 hover:text-orange-400'
                          : '',
                        errorModal
                          ? 'text-red-500 hover:border-red-500 hover:text-red-500'
                          : '',
                      ].join(' ')}
                      type='button'
                      onClick={onCancel}
                    >
                      {cancelText}
                    </button>
                  )}

                  {onOK && (
                    <button
                      className={[
                        confirmModal || warningModal || errorModal
                          ? 'normal_btn text-white border-transparent px-2'
                          : 'w-full',
                        confirmModal
                          ? 'bg-green-500 hover:border-green-500 hover:text-green-500'
                          : '',
                        warningModal
                          ? 'bg-orange-400 hover:border-orange-400 hover:text-orange-400'
                          : '',
                        errorModal
                          ? 'bg-red-500 hover:border-red-500 hover:text-red-500'
                          : '',
                      ].join(' ')}
                      type={enableForm ? 'submit' : 'button'}
                      disabled={isLoading}
                      onClick={okHandler}
                    >
                      {isLoading ? (
                        <span className='load_spinner w-4' />
                      ) : (
                        okText
                      )}
                    </button>
                  )}
                </div>
              )}
            </Wrapper>
          </div>
        </div>
      </div>
    </div>
  );

  return open && createPortal(element, document.getElementById('timex_modal'));
};
