'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const Popover = ({
  topSpace = 6,
  content,
  contentDirection = 'right',
  children,
}) => {
  const popoverRef = useRef(null);

  const [visibleMenu, setVisibleMenu] = useState(false);

  const hangleClickOutside = useCallback((e) => {
    if (popoverRef.current && popoverRef.current.contains(e.target)) {
      setVisibleMenu(true);
    } else {
      setVisibleMenu(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('click', hangleClickOutside);
  }, [hangleClickOutside]);

  const getContentDirection = () => {
    switch (contentDirection) {
      case 'right':
        return 'right-0 translate-x-1/2 lg:translate-x-0';

      case 'left':
        return 'left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0';

      default:
        return '';
    }
  };

  return (
    <div
      ref={popoverRef}
      className='relative z-10 w-fit h-fit'
    >
      <div className='cursor-pointer flex active:scale-75 active:duration-500'>
        {content}
      </div>

      <div
        className={[
          'block absolute overflow-auto bg-white rounded shadow-tooltip',
          getContentDirection(),
          visibleMenu ? '' : 'hidden',
        ].join(' ')}
        style={{ marginTop: topSpace }}
      >
        {children}
      </div>
    </div>
  );
};

export default Popover;
