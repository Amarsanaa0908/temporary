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
    if (popoverRef.current && popoverRef.current.contains(e.target)) {
      setOpenMenu(true);
    } else {
      setOpenMenu(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('click', hangleClickOutside);
  }, [hangleClickOutside]);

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
    <div
      ref={popoverRef}
      className='relative z-[11]'
    >
      <div className='cursor-pointer active:scale-75 active:duration-500'>
        {content}
      </div>

      <div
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
