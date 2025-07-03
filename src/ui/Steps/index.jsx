'use client';

import { useState } from 'react';
import { createUUID } from '@/lib/helper';
import { CheckedOutline, ChevronArrow } from '@/utils/icons';
import MobileMode from './MobileMode';

const Steps = ({ steps, current, enableStep, normal = false, setCurrent }) => {
  const LAST_IDX = steps?.length && steps.length - 1;

  const [openDrawer, setOpenDrawer] = useState(false);

  const checkEnabledStep = (index) => {
    if (Number.isInteger(enableStep)) {
      return index > enableStep;
    } else {
      return index > current;
    }
  };

  const generateIcon = (index) => {
    if (index === current) {
      return steps[index].icon('var(--primary-color)');
    }

    if (steps[index].isDone) {
      return <CheckedOutline />;
    }

    return steps[index].icon(
      checkEnabledStep(index) ? 'silver' : 'var(--dark-color)'
    );
  };

  const tabOnChange = (move) => {
    if (move === 'next') {
      setCurrent((prev) => prev + 1);
    } else {
      setCurrent((prev) => (prev < 0 ? 0 : prev - 1));
    }
  };

  const titleOnClick = (index) => {
    setCurrent(index);
    setOpenDrawer(false);
  };

  const renderTitles = (inMobile = false) =>
    steps.map((item, idx) => [
      <button
        key={createUUID()}
        className={[
          'normal_btn h-fit flex gap-1 text-sm rounded-full py-1',
          item.isDone ? 'text-dark' : '',
          idx === current
            ? `text-primary font-[450] outline outline-primary ${
                normal ? 'bg-primary/10' : 'bg-primary/5'
              }`
            : 'font-medium',
        ].join(' ')}
        disabled={checkEnabledStep(idx)}
        onClick={() => titleOnClick(idx)}
      >
        {generateIcon(idx)}

        {item.title}
      </button>,
      inMobile ||
        (idx < LAST_IDX && (
          <ChevronArrow
            key={createUUID()}
            rotate='right'
          />
        )),
    ]);

  return (
    steps?.length > 0 && (
      <div className='flex flex-col gap-4.5'>
        <MobileMode
          steps={steps}
          current={current}
          openDrawer={openDrawer}
          normal={normal}
          renderTitles={renderTitles}
          tabOnChange={tabOnChange}
          setOpenDrawer={setOpenDrawer}
        />
        <div className='hidden md:flex justify-center items-center flex-wrap gap-3'>
          {renderTitles()}
        </div>
        <div className={normal ? '' : 'bg-white rounded-3xl shadow p-4.5'}>
          {steps[current].content}

          <div className='flex justify-center md:justify-end gap-2 mt-4.5'>
            {current === 0 || (
              <button
                className='normal_btn text-dark rounded-full'
                onClick={() => tabOnChange('prev')}
              >
                Өмнөх
              </button>
            )}

            {current === LAST_IDX || (
              <button
                className='first_btn rounded-full'
                disabled={current + 1 > enableStep}
                onClick={() => tabOnChange('next')}
              >
                Дараах
              </button>
            )}
          </div>
        </div>
      </div>
    )
  );
};

export default Steps;
