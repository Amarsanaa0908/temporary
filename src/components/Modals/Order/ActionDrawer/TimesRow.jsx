import { useEffect, useState } from 'react';
import { Controller } from 'react-hook-form';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { FormElement } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const TimesRow = ({
  orderID,
  bundleID,
  employeeID,
  services,
  startDate,
  selectedTime,
  prevServiceID,
  bundlePrevTime,
  control,
  watch,
  errors,
  chooseTimeHandler,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [times, setTimes] = useState([]);

  useEffect(() => {
    if (employeeID && services?.length > 0 && startDate) {
      const DATA = {
        serviceIds: services,
        employeeId: employeeID,
        startDate: moment(startDate).format(dateFormats.WITHOUT_TIME),
      };

      orderID && (DATA.id = orderID);

      callPost(`${apiList.order}/time`, DATA, { hideMsg: true }).then((res) => {
        if (res?.data?.times) {
          setTimes(res.data.times);
        } else {
          setTimes([]);
        }

        setIsLoading(false);
      });
    }
  }, [orderID, employeeID, services, startDate]);

  // useEffect(() => {
  //   if (employeeID && services?.length > 0 && startDate) {
  //     const DATA = {
  //       employeeId: employeeID,
  //       startDate: moment(startDate).format(dateFormats.WITHOUT_TIME),
  //     };

  //     orderID && (DATA.id = orderID);

  //     if (bundleID) {
  //       DATA.bundleId = bundleID;
  //       DATA.previousServiceId = prevServiceID;
  //       DATA.previousTime = bundlePrevTime ?? '';
  //       DATA.serviceId = services[0];
  //     } else {
  //       DATA.serviceIds = services;
  //     }

  //     callPost(`${apiList.order}/${bundleID ? 'bundle/' : ''}time`, DATA, {
  //       hideMsg: true,
  //     }).then((res) => {
  //       if (res?.data?.times) {
  //         setTimes(res.data.times);
  //       } else {
  //         setTimes([]);
  //       }

  //       setIsLoading(false);
  //     });
  //   }
  // }, [orderID, bundleID, employeeID, services, startDate]);

  const renderTimes = () => {
    const timesList = (
      <div className='w-full grid grid-cols-3 gap-3'>
        {times.map((time) => (
          <button
            key={time}
            className={[
              'normal_btn w-full text-dark',
              selectedTime === time ? '!bg-primary !text-white' : '',
            ].join(' ')}
            type='button'
            onClick={() => chooseTimeHandler(time)}
          >
            {time}
          </button>
        ))}
      </div>
    );

    if (bundleID) {
      return timesList;
    }

    return (
      <Controller
        name='orderTime'
        control={control}
        defaultValue={watch('orderTime')}
        render={() => timesList}
      />
    );
  };

  return isLoading ? (
    <span className='load_spinner w-6 mx-auto' />
  ) : (
    <FormElement
      label='Эхлэх цаг'
      message={!bundleID && times?.length > 0 && errors.orderTime?.message}
    >
      <div className='w-full'>
        {times?.length > 0 ? (
          renderTimes()
        ) : (
          <center className='text-red-500 font-medium'>
            Боломжит цаг дууссан байна.
          </center>
        )}
      </div>
    </FormElement>
  );
};

export default TimesRow;
