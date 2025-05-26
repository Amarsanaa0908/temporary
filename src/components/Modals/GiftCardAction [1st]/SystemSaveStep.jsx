import { Controller } from 'react-hook-form';
import { createUUID, formatAmount } from '@/lib/helper';
import { DatePicker, FormElement, InputAddon } from '@/ui';

const SystemSaveStep = ({ codes, errors, control, watch }) => {
  return (
    <div className='flex flex-col gap-3'>
      <div>
        <span className='flex items-center justify-between text-sm px-[6px] mb-[2px]'>
          <p>Картын дугаарууд</p>

          <p className='text-neutral-400'>Нийт: {codes.length}</p>
        </span>

        <ul className='max-h-32 overflow-scroll flex flex-wrap gap-2 border rounded-xl px-2 py-3'>
          {codes.map((code) => (
            <li
              key={createUUID()}
              className='text-sm border shadow rounded-full px-2'
            >
              {code}
            </li>
          ))}
        </ul>
      </div>

      <FormElement
        label='Мөнгөн дүн'
        message={errors.amount?.message}
      >
        <Controller
          name='amount'
          control={control}
          defaultValue={watch('amount') ?? ''}
          render={({ field: { onChange, value } }) => (
            <InputAddon
              after='₮'
              value={formatAmount(value, 1).formatted}
              alert={errors.amount}
              noArrow
              onChange={(e) =>
                onChange(formatAmount(e.target.value, 1).formatted)
              }
            />
          )}
        />
      </FormElement>

      <FormElement
        label='Хүчинтэй хугацаа'
        message={errors.date?.message}
      >
        <Controller
          name='date'
          control={control}
          defaultValue={watch('date')}
          render={({ field: { onChange, value } }) => {
            const getDates = (dates) =>
              dates?.length > 0 ? dates.map((date) => new Date(date)) : [];

            return (
              <DatePicker
                value={getDates(value)}
                minDate={new Date()}
                alert={errors.date}
                onChange={(date) => onChange(getDates(date))}
                range
                shownCleaner
              />
            );
          }}
        />
      </FormElement>
    </div>
  );
};

export default SystemSaveStep;
