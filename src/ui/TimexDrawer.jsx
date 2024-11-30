import Drawer from 'react-modern-drawer';
import { ChevronDoubleArrow } from '@/utils/icons';

const TimexDrawer = ({ title = '', open, onClose, children }) => {
  return (
    <Drawer
      className='md:!w-fit'
      open={open}
      direction='right'
      onClose={onClose}
    >
      <div className='w-[68vw]'>
        <div className='h-12 flex justify-between items-center border-b px-4'>
          <b className='text-xl'>{title}</b>

          <button
            className='normal_btn h-auto p-0'
            onClick={onClose}
          >
            <ChevronDoubleArrow
              styles='stroke-dark group-hover:stroke-primary'
              size={24}
            />
          </button>
        </div>

        <div
          className='overflow-auto p-4'
          style={{ height: 'calc(100vh - 96px)' }}
        >
          {children}
        </div>

        <div className='h-12 flex justify-between items-center border-t px-4'>
          <button
            className='text_btn text-red-500 text-sm pl-2 pr-[2px] py-1 hover:bg-red-200/20 hover:text-red-500'
            onClick={onClose}
          >
            Буцах
            <span className='mt-[2px]'>
              <ChevronDoubleArrow
                rotate='right'
                styles='stroke-red-500'
              />
            </span>
          </button>
        </div>
      </div>
    </Drawer>
  );
};

export default TimexDrawer;
