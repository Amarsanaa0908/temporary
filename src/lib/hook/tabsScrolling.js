import { useEffect, useRef, useState } from 'react';

export const useTabsScrolling = () => {
  const wrapperRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const checkOverflow = () => {
      if (wrapperRef.current) {
        setCanScrollLeft(wrapperRef.current.scrollLeft > 0);
        setCanScrollRight(
          wrapperRef.current.scrollWidth >
            wrapperRef.current.scrollLeft + wrapperRef.current.clientWidth
        );
      }
    };

    // Initial check
    checkOverflow();

    // Add a scroll event listener to track the scroll position
    const handleScroll = () => {
      if (wrapperRef.current) {
        setCanScrollLeft(wrapperRef.current.scrollLeft > 0);
        setCanScrollRight(
          wrapperRef.current.scrollWidth >
            wrapperRef.current.scrollLeft + wrapperRef.current.clientWidth
        );
      }
    };

    window.addEventListener('resize', checkOverflow);
    wrapperRef.current?.addEventListener('scroll', handleScroll);

    // Cleanup event listeners on unmount
    return () => {
      window.removeEventListener('resize', checkOverflow);
      wrapperRef.current?.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollListRight = () => {
    if (wrapperRef.current) {
      wrapperRef.current.scrollLeft += 100; // Scroll 100px to the right
    }
  };

  const scrollListLeft = () => {
    if (wrapperRef.current) {
      wrapperRef.current.scrollLeft -= 100; // Scroll 100px to the left
    }
  };

  return {
    wrapperRef,
    canScrollLeft,
    canScrollRight,
    scrollListRight,
    scrollListLeft,
  };
};
