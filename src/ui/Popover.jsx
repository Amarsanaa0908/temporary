'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const Popover = ({
  topSpace = 6,
  content,
  contentDirection = 'right',
  contentRadius = 4,
  children,
}) => {
  const popoverRef = useRef(null);

  const [openMenu, setOpenMenu] = useState(false);

  const hangleClickOutside = useCallback((e) => {
    if (!popoverRef?.current?.contains(e.target)) {
      setOpenMenu(false);
    }
  }, []);

  useEffect(() => {
    if (openMenu) {
      document.addEventListener('click', hangleClickOutside);
    }

    return () => {
      document.removeEventListener('click', hangleClickOutside);
    };
  }, [openMenu, hangleClickOutside]);

  const getContentDirection = () => {
    switch (contentDirection) {
      case 'right':
        // return 'right-0 translate-x-1/2 lg:translate-x-0';
        return 'right-0';

      case 'left':
        // return 'left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0';
        return 'left-0';

      default:
        return '';
    }
  };

  return (
    <div className='relative z-[11]'>
      <button
        className='text_btn click_effect'
        type='button'
        onClick={() => setOpenMenu(true)}
      >
        {content}
      </button>

      <div
        ref={popoverRef}
        className={[
          'block absolute bg-white shadow-tooltip p-1',
          getContentDirection(),
          openMenu ? '' : 'hidden',
        ].join(' ')}
        style={{ borderRadius: contentRadius, marginTop: topSpace }}
      >
        {children}
      </div>
    </div>
  );
};

export default Popover;
