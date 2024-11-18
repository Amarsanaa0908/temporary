'use client';

import React, { createContext, useContext, useState } from 'react';
import Modal from 'react-minimal-modal';
import { BiSolidError } from 'react-icons/bi';

const AlertContext = createContext();

export const AlertProvider = ({ children }) => {
  const [config, setConfig] = useState({
    width: false,
    icon: false,
    title: '',
    content: '',
    yesText: 'Тийм',
    noText: 'Үгүй',
    borderColor: 'orange',
    hiddenNoButton: false,
    onYes: () => {},
    onNo: () => {},
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const showAlert = ({
    width,
    icon,
    title = 'Анхааруулга',
    content,
    yesText = 'Тийм',
    noText = 'Үгүй',
    borderColor = 'orange',
    hiddenNoButton = false,
    onYes,
    onNo,
  }) => {
    setConfig({
      width,
      icon,
      title,
      content,
      yesText,
      noText,
      borderColor,
      hiddenNoButton,
      onYes,
      onNo,
    });

    setIsOpen(true);
  };

  const yesHandler = () => {
    setIsLoading(true);
    config.onYes();
  };

  const noHandler = () => {
    if (config.onNo) {
      config.onNo();
    } else {
      setIsOpen(false);
    }

    setIsLoading(false);
  };

  const hideAlert = () => {
    setIsOpen(false);
    setIsLoading(false);
  };

  return (
    <AlertContext.Provider value={{ showAlert, hideAlert }}>
      {children}

      <Modal
        className='border-2 rounded-xl p-6'
        style={{ borderColor: config.borderColor }}
        width={config.width}
        open={isOpen}
        hideIcon
      >
        <div className='flex gap-4'>
          {config.icon ? (
            config.icon
          ) : (
            <div className='min-w-fit'>
              <BiSolidError
                className='mt-1'
                size={28}
                color={config.borderColor}
              />
            </div>
          )}

          <div className='flex flex-col gap-1'>
            {config.title && <b className='font-semibold'>{config.title}</b>}

            {config.content}
          </div>
        </div>

        <div className='flex justify-center md:justify-end gap-4 mt-4'>
          {config.hiddenNoButton || (
            <button
              className='normal_btn text-dark !shadow-none'
              disabled={isLoading}
              onClick={noHandler}
            >
              {config.noText}
            </button>
          )}

          <button
            className='normal_btn text-white border-none hover:text-white hover:border-none'
            style={{ backgroundColor: config.borderColor }}
            disabled={isLoading}
            onClick={yesHandler}
          >
            {isLoading ? <span className='load_spinner w-4' /> : config.yesText}
          </button>
        </div>
      </Modal>
    </AlertContext.Provider>
  );
};

export const useAlert = () => useContext(AlertContext);
