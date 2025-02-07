import { createUUID } from '@/lib/helper';
import { CheckedOutline, ChevronArrow } from '@/utils/icons';
import MobileHeader from './MobileHeader';

const Steps = ({
  steps,
  current,
  opened,
  normal = false,
  setCurrent,
  nextOnClick,
}) => {
  const LAST_IDX = steps?.length && steps.length - 1;

  const enabledStepChecker = (index) => {
    if (Number.isInteger(opened)) {
      return index > opened;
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
      enabledStepChecker(index) ? 'silver' : 'var(--dark-color)'
    );
  };

  const renderHeaders = (inMobile = false) =>
    steps.map((item, idx) => [
      <button
        key={createUUID()}
        className={[
          'normal_btn flex gap-1 text-sm font-medium rounded-full',
          item.isDone ? 'text-dark hover:text-gray-400' : '',
          idx === current
            ? `${
                normal ? 'bg-primary/10' : 'bg-primary/5'
              } outline outline-primary`
            : '',
        ].join(' ')}
        disabled={enabledStepChecker(idx)}
        onClick={() => setCurrent(idx)}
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
        <MobileHeader
          steps={steps}
          current={current}
          normal={normal}
          renderHeaders={renderHeaders}
        />

        <div className='hidden md:flex justify-center items-center flex-wrap gap-3'>
          {renderHeaders()}
        </div>

        <div className={normal ? '' : 'bg-white rounded-3xl shadow p-4.5'}>
          {steps[current].content}

          <div className='flex justify-center md:justify-end gap-2 mt-4.5'>
            {current === 0 || (
              <button
                className='normal_btn text-dark rounded-full'
                onClick={() => setCurrent((prev) => prev - 1)}
              >
                Өмнөх
              </button>
            )}

            {current === LAST_IDX || (
              <button
                className='first_btn rounded-full'
                disabled={current + 1 > opened}
                onClick={() => setCurrent((prev) => prev + 1)}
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
