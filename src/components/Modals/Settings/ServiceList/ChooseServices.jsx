'use client';

import { useState } from 'react';
import { Modal, Checkbox, InputAddon } from '@/ui';
import { SearchingIcon } from '@/utils/icons';

const ChooseServices = ({
  open,
  services,
  onChange,
  setServicesList,
  setChosenServices,
  onClose,
}) => {
  const [searching, setSearching] = useState('');

  const onSwitch = (index) => {
    setServicesList((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, chosen: !item.chosen } : item
      )
    );
  };

  const addOnClick = () => {
    onChange(services);
    setChosenServices(services);

    onClose();
  };

  return (
    <Modal
      title='Багцад орох үйлчилгээ'
      open={open}
      okText='Нэмэх'
      onOK={addOnClick}
      onClose={onClose}
    >
      <InputAddon
        placeholder='Хайх...'
        after={<SearchingIcon />}
        value={searching}
        onChange={(e) => setSearching(e.target.value)}
      />

      <ul className='mt-4.5'>
        {services?.length > 0 &&
          services.map((service, idx) => {
            const elem = (
              <li
                key={service.id}
                className='border-b'
              >
                <Checkbox
                  name={service.id}
                  checked={service.chosen}
                  labelFull
                  paddingY={8}
                  onChange={() => onSwitch(idx)}
                >
                  {service.name}
                </Checkbox>
              </li>
            );

            if (searching) {
              return String(service.name)
                .toLowerCase()
                .includes(String(searching).toLowerCase())
                ? elem
                : null;
            } else {
              return elem;
            }
          })}
      </ul>
    </Modal>
  );
};

export default ChooseServices;
