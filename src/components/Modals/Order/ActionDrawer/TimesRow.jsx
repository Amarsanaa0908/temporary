import { useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { FormElement } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const TimesRow = ({
  orderID,
  employeeID,
  services,
  startDate,
  selectedTime,
  control,
  watch,
  errors,
  chooseTimeHandler,
}) => {
  const [times, setTimes] = useState([]);

  useEffect(() => {
    if (employeeID && services && startDate) {
      const DATA = {
        employeeId: employeeID,
        serviceIds: services,
        startDate: moment(startDate).format(dateFormats.WITHOUT_TIME),
      };

      orderID && (DATA.id = orderID);

      callPost(`${apiList.order}/time`, DATA, { hideMsg: true }).then((res) => {
        if (res?.data?.times) {
          setTimes(res.data.times);
        } else {
          setTimes([]);
        }
      });
    }
  }, [orderID, employeeID, services, startDate]);

  return times?.length > 0 ? (
    <FormElement
      label='Эхлэх цаг'
      message={errors.orderTime?.message}
    >
      <Controller
        name='orderTime'
        control={control}
        defaultValue={watch('orderTime')}
        render={() => (
          <div className='w-full grid grid-cols-3 gap-3'>
            {times.map((item) => (
              <button
                key={item}
                className={[
                  'normal_btn w-full text-dark',
                  selectedTime === item ? '!bg-primary !text-white' : '',
                ].join(' ')}
                type='button'
                onClick={() => chooseTimeHandler(item)}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      />
    </FormElement>
  ) : (
    <center className='text-red-500 font-medium mb-4.5'>
      Боломжит цаг дууссан байна.
    </center>
  );
};

export default TimesRow;
