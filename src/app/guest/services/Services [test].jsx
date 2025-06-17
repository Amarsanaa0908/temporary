'use client';

import { useEffect, useRef, useState } from 'react';
import GuestLayout from '@/layouts/GuestLayout';

export default function Services() {
  const scrollRef = useRef(null);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [scrollWidth, setScrollWidth] = useState(0);
  const [clientWidth, setClientWidth] = useState(0);

  // Scroll хөдөлгөөнийг хянах
  useEffect(() => {
    // const el = scrollRef.current;
    // if (!el) return;

    if (scrollRef?.current) {
      const el = scrollRef.current;

      const handleScroll = () => {
        setScrollLeft(el.scrollLeft);
      };

      el.addEventListener('scroll', handleScroll, { passive: true });

      // Эхний render дээр хэмжээг авах
      const updateDimensions = () => {
        setScrollWidth(el.scrollWidth);
        setClientWidth(el.clientWidth);
        setScrollLeft(el.scrollLeft);
      };

      requestAnimationFrame(updateDimensions);

      return () => el.removeEventListener('scroll', handleScroll);
    }
  }, []);

  // Scroll buttons
  const scrollByAmount = 150;

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: scrollByAmount, behavior: 'smooth' });
  };

  const scrollLeftFunc = () => {
    scrollRef.current?.scrollBy({ left: -scrollByAmount, behavior: 'smooth' });
  };

  return (
    <GuestLayout>
      <div className='w-[calc(100vw-42px)] sm:w-[calc(100vw-84px)] lg:w-full p-4 space-y-4'>
        <div className='flex justify-between'>
          {scrollLeft > 0 ? (
            <button
              onClick={scrollLeftFunc}
              className='px-4 py-2 bg-gray-300 rounded'
            >
              ◀
            </button>
          ) : (
            <div />
          )}

          <ul className='flex gap-2 text-sm'>
            <li>Scroll left: {scrollLeft}</li>
            <li>Scroll width: {scrollWidth}</li>
            <li>Client width: {clientWidth}</li>
          </ul>

          {scrollLeft < scrollWidth - clientWidth ? (
            <button
              onClick={scrollRight}
              className='px-4 py-2 bg-gray-300 rounded'
            >
              ▶
            </button>
          ) : (
            <div />
          )}
        </div>

        <ul
          ref={scrollRef}
          className='flex overflow-x-auto whitespace-nowrap border p-2 rounded bg-gray-100'
        >
          {Array.from({ length: 20 }).map((_, idx) => (
            <li
              key={idx}
              className='min-w-[150px] mx-1 px-4 py-2 bg-blue-200 rounded-full text-center shrink-0'
            >
              Item {idx + 1}
            </li>
          ))}
        </ul>

        <div className='text-sm text-gray-700'>
          <div>scrollLeft: {scrollLeft}</div>
          <div>scrollWidth: {scrollWidth}</div>
          <div>clientWidth: {clientWidth}</div>
        </div>
      </div>
    </GuestLayout>
  );
}
