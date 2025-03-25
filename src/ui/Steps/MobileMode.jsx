import { useRef } from 'react';
import { ChevronArrow, CloseIcon } from '@/utils/icons';

const MobileMode = ({
  steps,
  current,
  openDrawer,
  normal,
  renderTitles,
  tabOnChange,
  setOpenDrawer,
}) => {
  const drawerRef = useRef();

  const closeOnClick = (e) => {
    if (drawerRef.current === e.target) {
      setOpenDrawer(false);
    }
  };

  return (
    <div
      className={[
        'block md:hidden bg-white',
        normal ? '' : 'rounded-3xl shadow-sm px-3 py-2',
      ].join(' ')}
    >
      <div className='md:hidden flex justify-center items-center gap-3'>
        {current === 0 || (
          <button
            className='normal_btn h-auto p-[2px]'
            onClick={() => tabOnChange('prev')}
          >
            <ChevronArrow rotate='left' />
          </button>
        )}

        <button
          className='normal_btn h-fit cursor-pointer flex items-center gap-2 text-dark px-[6px] py-px'
          onClick={() => setOpenDrawer((prev) => !prev)}
        >
          {steps[current].activeIcon}
          {steps[current].title}
        </button>

        {current < steps?.length - 1 && (
          <button
            className='normal_btn h-auto p-[2px]'
            onClick={() => tabOnChange('next')}
          >
            <ChevronArrow rotate='right' />
          </button>
        )}
      </div>

      {openDrawer && (
        <div
          ref={drawerRef}
          className='bg-gray-300/60 absolute top-0 left-0 z-50 w-full h-screen grid place-content-center'
          onClick={closeOnClick}
        >
          <div className='w-fit flex flex-col items-center gap-4 bg-white shadow-md p-4 rounded-4.5'>
            {renderTitles(true)}
          </div>

          <button
            className='normal_btn rounded-full mx-auto mt-3'
            onClick={() => setOpenDrawer(false)}
          >
            <CloseIcon styles='!fill-dark group-hover:!fill-red-500' />
          </button>
        </div>
      )}
    </div>
  );
};

export default MobileMode;
