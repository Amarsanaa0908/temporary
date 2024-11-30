import { useState } from 'react';
import { TbFilterSearch } from 'react-icons/tb';
import { Calendar, Popover } from '@/ui';

const FilterPopover = ({}) => {
  const [selectedDate, setSelectedDate] = useState(null);

  return (
    <Popover
      content={
        <button className='px-[6px]'>
          <TbFilterSearch size={20} />
        </button>
      }
    >
      <Calendar
        disableDays
        onChange={setSelectedDate}
      />

      {selectedDate && <p>{selectedDate.format('YYYY/MM/DD')}</p>}
    </Popover>
  );
};

export default FilterPopover;
