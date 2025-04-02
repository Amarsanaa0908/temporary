'use client';

import { useState } from 'react';
import { ChevronArrow } from '@/utils/icons';

const Collapse = ({ children, title, opened = false }) => {
  const [isOpen, setIsOpen] = useState(opened);

  return (
    <div>
      <button
        className='text_btn group w-full justify-between py-1'
        type='button'
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {title}

        <span
          className={[
            'transition-transform duration-300',
            isOpen ? 'rotate-180' : 'rotate-0',
          ].join(' ')}
        >
          <ChevronArrow
            rotate='down'
            styles='stroke-dark group-hover:stroke-primary'
          />
        </span>
      </button>

      {/* <div
        ref={contentRef}
        className='overflow-hidden transition-all duration-300 ease-in-out'
        style={{
          maxHeight: isOpen ? contentRef.current.scrollHeight : 0,
        }}
      >
        {children}
      </div> */}

      {isOpen && <div className='mt-1 pb-2'> {children}</div>}
    </div>
  );
};

export default Collapse;
