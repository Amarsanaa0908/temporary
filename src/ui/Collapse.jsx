'use client';

import { useState } from 'react';
import { ChevronArrow } from '@/utils/icons';

const Collapse = ({
  children,
  title,
  disabled = false,
  opened = false,
  /* ===== Гадны функц хэрэглэвэл ===== */
  customOpened = false,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(opened);

  const openOnChange = () => {
    if (onChange) {
      onChange();
    } else {
      setIsOpen((prev) => !prev);
    }
  };

  return (
    <div>
      <button
        className='text_btn group w-full justify-between py-1'
        type='button'
        disabled={disabled}
        onClick={openOnChange}
      >
        {title}

        <span
          className={[
            'transition-transform duration-300',
            customOpened || isOpen ? 'rotate-180' : 'rotate-0',
          ].join(' ')}
        >
          <ChevronArrow
            rotate='down'
            styles='stroke-dark group-hover:stroke-primary'
          />
        </span>
      </button>

      {(customOpened || isOpen) && <div className='mt-1 pb-2'> {children}</div>}
    </div>
  );
};

export default Collapse;
