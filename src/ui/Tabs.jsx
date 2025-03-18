'use client';

import { useState } from 'react';
import { createUUID } from '@/lib/helper';
import { useTabsScrolling } from '@/lib/hook/tabsScrolling';
import { ChevronArrow } from '@/utils/icons';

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
                    key={createUUID()}
                    className={[
                      'border-b-[1px] border-b-primary',
                      idx === 0 ? 'pr-1' : '',
                      idx === tabs.length - 1 ? 'pl-1' : '',
                    ].join(' ')}
                  >
                    <button
                      className={[
                        'normal_btn relative rounded-b-none border-[1px] hover:border-b-0 hover:border-primary',
                        'hover:shadow-none outline-none hover:outline-none',
                        idx === activeTab
                          ? 'text-primary border-primary'
                          : 'text-dark bg-gray-100 hover:bg-gray-100',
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
              className='group first_btn absolute top-1/2 left-0 -translate-y-1/2 h-auto opacity-80 p-1'
              onClick={scrollListLeft}
            >
              <ChevronArrow
                rotate='left'
                styles='stroke-white group-hover:stroke-primary'
              />
            </button>
          )}

          {canScrollRight && (
            <button
              className='group first_btn absolute top-1/2 right-0 -translate-y-1/2 h-auto opacity-80 p-1'
              onClick={scrollListRight}
            >
              <ChevronArrow styles='stroke-white group-hover:stroke-primary' />
            </button>
          )}
        </div>

        {tabs[activeTab].content}
      </div>
    );
  }
};

export default Tabs;
