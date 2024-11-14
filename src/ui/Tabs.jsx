'use client';

import { useState } from 'react';
import { v4 as uuid } from 'uuid';
import { useTabsScrolling } from '@/lib/hook/tabsScrolling';

const Tabs = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  const {
    wrapperRef,
    canScrollLeft,
    canScrollRight,
    scrollListRight,
    scrollListLeft,
  } = useTabsScrolling();

  if (Array.isArray(tabs) && tabs.length > 0) {
    return (
      <div className='flex flex-col gap-4'>
        <div className='relative'>
          <ul
            ref={wrapperRef}
            className='flex overflow-hidden whitespace-nowrap'
          >
            {tabs.map(
              (tab, idx) =>
                tab && (
                  <li
                    key={uuid()}
                    className='h-fit border-b border-b-primary'
                  >
                    <button
                      className={[
                        'relative normal_btn border-b-0 rounded-b-none mx-[2px] hover:shadow-none',
                        idx === activeTab
                          ? 'text-primary border-primary'
                          : 'text-dark bg-gray-100 hover:border-none',
                      ].join(' ')}
                      onClick={() => setActiveTab(idx)}
                    >
                      {tab.title}

                      <div
                        className={
                          idx === activeTab
                            ? 'absolute bottom-0 translate-y-1/2 w-full h-1 bg-white'
                            : ''
                        }
                      />
                    </button>
                  </li>
                )
            )}
          </ul>

          {canScrollLeft && (
            <button
              className='first_btn absolute top-1/2 left-0 -translate-y-1/2 h-auto opacity-80 px-2'
              onClick={scrollListLeft}
            >
              {'<'}
            </button>
          )}

          {canScrollRight && (
            <button
              className='first_btn absolute top-1/2 right-0 -translate-y-1/2 h-auto opacity-80 px-2'
              onClick={scrollListRight}
            >
              {'>'}
            </button>
          )}
        </div>

        {tabs[activeTab].content}
      </div>
    );
  }
};

export default Tabs;
