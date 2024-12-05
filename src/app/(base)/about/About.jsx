'use client';

import { useState } from 'react';
import { DiApple, DiAndroid } from 'react-icons/di';
import {
  InputAddon,
  InputPassword,
  InputPrefix,
  Modal,
  Notification,
  Select,
  Textarea,
} from '@/ui';
import BaseLayout from '@/layouts/BaseLayout';
import TestDatePicker from './TestDatePicker';

const About = () => {
  const [selectedOption, setSelectedOption] = useState('');
  const [openModal, setOpenModal] = useState(false);

  const options = (which = '') => [
    { value: `${which + ' [chocolate]'}`, label: `${which + ' [Chocolate]'}` },
    { value: `${which + ' [coffee]'}`, label: `${which + ' [Coffee]'}` },
    { value: `${which + ' [apple ade]'}`, label: `${which + ' [Apple ade]'}` },
    { value: `${which + ' [vanilla]'}`, label: `${which + ' [Vanilla]'}` },
  ];

  const selectOnChange = (which, selected) => {
    console.log(`${which}--->`, selected);

    setSelectedOption(selected && selected.value);
  };

  return (
    <BaseLayout>
      <div className='flex flex-col-reverse md:grid md:grid-cols-2 gap-8 p-4'>
        <div>
          <button onClick={() => setOpenModal(true)}>Open Modal</button>

          <Modal
            title='Hello'
            open={openModal}
            width={340}
            noCloseIcon
            onCancel={() => setOpenModal(false)}
          >
            I am a modal
          </Modal>

          <div className='flex flex-col gap-4 border-t border-b border-blue-400 py-6 my-4'>
            <button
              onClick={() =>
                Notification.success({
                  title: 'This is success notification',
                  desc: 'Бид танд захиалга, үйл ажиллагаагаа төлөвлөх хялбар шийдлийг санал болгож байна.',
                })
              }
            >
              Show success notification
            </button>

            <button
              onClick={() =>
                Notification.warning({
                  title: 'This is warning notification',
                  desc: 'Бид танд захиалга, үйл ажиллагаагаа төлөвлөх хялбар шийдлийг санал болгож байна.',
                })
              }
            >
              Show warning notification
            </button>

            <button
              onClick={() =>
                Notification.error({ title: 'This is error notification' })
              }
            >
              Show error notification
            </button>
          </div>

          <div className='border-b border-blue-400 pb-4 mb-8'>
            <h1>Цаг захиалгын платформ</h1>
            <p>
              Бид танд захиалга, үйл ажиллагаагаа төлөвлөх хялбар шийдлийг санал
              болгож байна.
            </p>
          </div>

          <div className='border-b border-blue-400 pb-6 mb-8'>
            <h1>This is heading 1</h1>
            <h2>This is heading 2</h2>
            <h3>This is heading 3</h3>
            <h4>This is heading 4</h4>
            <h5>This is heading 5</h5>
            <h6>This is heading 6</h6>
          </div>

          <div className='flex flex-col gap-2 border-b border-blue-400 pb-6 mb-8'>
            <button>Primary button</button>
            <button disabled>Disabled button</button>

            <button className='first_btn'>First button</button>
            <button className='second_btn'>Second button</button>
            <button className='third_btn'>Third button</button>
            <button className='normal_btn'>Normal button</button>

            <button className='text_btn'>Text button</button>
          </div>

          <div className='flex flex-col gap-2 border-b border-blue-400 pb-6 mb-8'>
            <input placeholder='Primary' />
            <input
              placeholder='Disabled'
              disabled
            />

            <input
              className='alert_input'
              placeholder='Alert'
            />
            <input
              className='no_arrow'
              placeholder='Number (No arrow)'
              type='number'
            />
            <input
              placeholder='Number'
              type='number'
            />
            <input
              className='rounded_input'
              placeholder='Rounded'
            />
          </div>

          <div className='flex flex-col gap-2 border-b border-blue-400 pb-6 mb-8'>
            <InputAddon
              placeholder='Before addon input'
              before={
                <DiApple
                  size={20}
                  color='var(--primary-color)'
                />
              }
            />

            <InputAddon
              placeholder='Alert before addon input'
              before={
                <DiApple
                  size={20}
                  color='var(--primary-color)'
                />
              }
              alert
            />

            <InputAddon
              placeholder='After addon input'
              after={
                <DiAndroid
                  size={20}
                  color='var(--primary-color)'
                />
              }
            />

            <InputAddon
              placeholder='Alert after addon input'
              after={
                <DiAndroid
                  size={20}
                  color='var(--primary-color)'
                />
              }
              alert
            />

            <InputAddon
              placeholder='Both addon input'
              before={
                <DiApple
                  size={20}
                  color='var(--primary-color)'
                />
              }
              after={
                <DiAndroid
                  size={20}
                  color='var(--primary-color)'
                />
              }
            />

            <InputAddon
              placeholder='Both addon input'
              before={
                <DiApple
                  size={20}
                  color='var(--primary-color)'
                />
              }
              after={
                <DiAndroid
                  size={20}
                  color='var(--primary-color)'
                />
              }
              alert
            />

            <InputAddon
              placeholder='Both addon input'
              before={
                <DiApple
                  size={20}
                  color='var(--primary-color)'
                />
              }
              after={
                <DiAndroid
                  size={20}
                  color='var(--primary-color)'
                />
              }
              disabled
            />
          </div>

          <div className='flex flex-col gap-2 border-b border-blue-400 pb-6 mb-8'>
            <InputPrefix
              placeholder='Before prefix input'
              before={
                <DiApple
                  size={20}
                  color='var(--primary-color)'
                />
              }
            />

            <InputPrefix
              placeholder='Alert before prefix input'
              before={
                <DiApple
                  size={20}
                  color='var(--primary-color)'
                />
              }
              alert
            />

            <InputPrefix
              placeholder='After prefix input'
              after={
                <DiAndroid
                  size={20}
                  color='var(--primary-color)'
                />
              }
            />

            <InputPrefix
              placeholder='Alert after prefix input'
              after={
                <DiAndroid
                  size={20}
                  color='var(--primary-color)'
                />
              }
              alert
            />

            <InputPrefix
              placeholder='Both prefix input'
              before={
                <DiApple
                  size={20}
                  color='var(--primary-color)'
                />
              }
              after={
                <DiAndroid
                  size={20}
                  color='var(--primary-color)'
                />
              }
            />

            <InputPrefix
              placeholder='Both prefix input'
              before={
                <DiApple
                  size={20}
                  color='var(--primary-color)'
                />
              }
              after={
                <DiAndroid
                  size={20}
                  color='var(--primary-color)'
                />
              }
              alert
            />

            <InputPrefix
              placeholder='Both prefix input'
              before={
                <DiApple
                  size={20}
                  color='var(--primary-color)'
                />
              }
              after={
                <DiAndroid
                  size={20}
                  color='var(--primary-color)'
                />
              }
              disabled
            />
          </div>

          <div className='flex flex-col gap-2 border-b border-blue-400 pb-6 mb-8'>
            <InputPassword placeholder='Password input' />

            <InputPassword
              placeholder='Password prefix input'
              before={
                <DiApple
                  size={20}
                  color='var(--primary-color)'
                />
              }
            />

            <InputPassword
              placeholder='Password disabled input'
              disabled
            />

            <InputPassword
              placeholder='Password alert input'
              alert
            />
          </div>

          <div className='flex flex-col gap-2 border-b border-blue-400 pb-6 mb-8'>
            <Textarea placeholder='Primary' />
            <Textarea
              placeholder='Disabled'
              disabled
            />

            <Textarea
              placeholder='Counted'
              shownCount
              maxLength={100}
            />

            <Textarea
              placeholder='Alert'
              type='alert'
            />
          </div>

          <div className='flex flex-col gap-2 border-b border-blue-400 pb-6 mb-8'>
            <Select
              options={options()}
              value={selectedOption}
              onChange={(sel) => selectOnChange('Default', sel)}
            />

            <Select
              options={options('Searchable')}
              value={selectedOption}
              placeholder='Searchable'
              searchable
              onChange={(sel) => selectOnChange('Searchable', sel)}
            />

            <Select
              options={options('Multiple')}
              value={selectedOption}
              placeholder='Multiple'
              multiple
              onChange={(sel) => selectOnChange('Multiple', sel)}
            />

            <Select
              options={options('Disabled')}
              value={selectedOption}
              placeholder='Disabled'
              disabled
              onChange={(sel) => selectOnChange('Disabled', sel)}
            />

            <Select
              options={options('Rounded')}
              value={selectedOption}
              placeholder='Rounded'
              rounded
              onChange={(sel) => selectOnChange('Rounded', sel)}
            />

            <Select
              options={options('Rounded multiple')}
              value={selectedOption}
              placeholder='Rounded multiple'
              rounded
              multiple
              onChange={(sel) => selectOnChange('Rounded multiple', sel)}
            />
          </div>

          <div className='flex flex-col gap-2 border-b border-blue-400 pb-6 mb-8'>
            <h3>Date Picker</h3>

            <TestDatePicker />
          </div>
        </div>

        <div className='relative grid place-content-center md:place-content-start'>
          <ul className='sticky top-[80px] w-[320px] h-[320px] overflow-auto list-decimal bg-cyan-200 rounded-lg pl-10 p-2'>
            <li>Radiobox</li>
            <li>Collapse /npm/</li>
            <li>Time picker</li>
            <li>Image Cutter</li>
            <li>Avatar</li>
            <li>Upload image</li>
            <li>Preview image</li>
            <li>Tabs /npm/</li>
            <li>Chart js</li>
          </ul>
        </div>
      </div>
    </BaseLayout>
  );
};

export default About;
