import { useEffect, useRef, useState } from 'react';

export const useHorizontalScrolling = ({ pageReload = false } = {}) => {
  const wrapperRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = (el) => {
    const { scrollLeft, scrollWidth, clientWidth } = el;

    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
  };

  useEffect(() => {
    if (wrapperRef?.current) {
      const el = wrapperRef.current;

      const handleScroll = () => updateScrollState(el);
      el.addEventListener('scroll', handleScroll, { passive: true });

      const observer = new ResizeObserver(() => updateScrollState(el));
      observer.observe(el);

      // Эхний хэмжээс
      requestAnimationFrame(() => updateScrollState(el));

      return () => {
        el.removeEventListener('scroll', handleScroll);
        observer.disconnect();
      };
    }
  }, [pageReload]);

  // useEffect(() => {
  //   if (wrapperRef?.current) {
  //     const scrolling = wrapperRef.current;

  //     const handleScroll = () => {
  //       const { scrollWidth, clientWidth, scrollLeft } = scrolling;

  //       if (scrollLeft > 0) {
  //         setCanScrollLeft(true);
  //       } else {
  //         setCanScrollLeft(false);
  //       }

  //       if (scrollLeft + clientWidth < scrollWidth) {
  //         setCanScrollRight(true);
  //       } else {
  //         setCanScrollRight(false);
  //       }
  //     };

  //     scrolling.addEventListener('scroll', handleScroll, { passive: true });
  //     requestAnimationFrame(handleScroll);

  //     return () => scrolling.removeEventListener('scroll', handleScroll);

  //     // window.addEventListener('resize', handleScroll);

  //     // return () => {
  //     //   scrolling.removeEventListener('scroll', handleScroll);
  //     //   window.removeEventListener('resize', handleScroll);
  //     // };
  //   }
  // }, [pageReload]);

  const scrollHandler = (rotate) => {
    const scrollByAmount = 100;

    if (rotate === 'left') {
      wrapperRef.current?.scrollBy({
        left: -scrollByAmount,
        behavior: 'smooth',
      });
    }

    if (rotate === 'right') {
      wrapperRef.current?.scrollBy({
        left: scrollByAmount,
        behavior: 'smooth',
      });
    }
  };

  return {
    wrapperRef,
    canScrollLeft,
    canScrollRight,
    scrollHandler,
  };
};
