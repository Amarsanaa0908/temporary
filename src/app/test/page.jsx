'use client';

import { useEffect, useState } from 'react';
import { Modal } from '@/ui';

const Test = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true);
  }, []);

  useEffect(() => {
    open &&
      Modal.error({
        content: 'Error modal',
        yesOnClick: Modal.hide,
      });
  }, [open]);

  return (
    <div className='h-[1000px] flex flex-col justify-between'>
      <Modal
        title='Hello World!'
        open={open}
        onOK={() =>
          Modal.warning({
            content: 'Are you sure?',
            yesOnClick: Modal.hide,
          })
        }
        onCancel={() => setOpen(false)}
        onClose={() => setOpen(false)}
      >
        <div className='flex flex-col gap-2'>
          This is Normal Modal
          <ul>
            {[...Array(120)].map((_, idx) => (
              <li>Item {idx + 1}</li>
            ))}
          </ul>
        </div>
      </Modal>

      <h1>Hello World!</h1>

      <h1>This is Footer!</h1>
    </div>
  );
};

export default Test;
