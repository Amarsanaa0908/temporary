'use client';

import { useEffect, useState } from 'react';

const Switch = ({ checked, onChange }) => {
  const [isON, setIsON] = useState(checked ? true : false);

  useEffect(() => {
    setIsON(checked ? true : false);
  }, [checked]);

  const onChangeHandler = () => {
    // onChange(!checked);
    // setIsON((prev) => !prev);

    onChange(checked);
    setIsON(checked);
  };

  return (
    <div
      className={[
        'my_effect cursor-pointer min-w-[52px] w-[52px] h-[26px] flex items-center rounded-full px-1',
        isON ? 'justify-end bg-primary' : 'justify-start bg-gray-300',
      ].join(' ')}
      onClick={onChangeHandler}
    >
      <span className='w-[20px] h-[20px] bg-white rounded-full' />
    </div>
  );
};

export default Switch;
