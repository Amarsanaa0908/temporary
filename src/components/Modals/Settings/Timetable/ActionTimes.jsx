'use client';

import { useCallback, useEffect, useState } from 'react';
import { createUUID } from '@/lib/helper';
import { Modal, SelectTimes, Switch } from '@/ui';
import { apiList, callGet, callPatch, callPost } from '@/axios/api';
import { useMainContext } from '@/context/MainContext';

const ActionTimes = ({ employeeID, open, setIsLoading, setOpen }) => {
  const { fetchUserStatus } = useMainContext();

  const [weekdays, setWeekdays] = useState([]);
  const [allSame, setAllSame] = useState(false);
  const [times, setTimes] = useState({});
  const [sameTimes, setSameTimes] = useState({
    startTime: '',
    endTime: '',
    lunchStartTime: '',
    lunchEndTime: '',
  });

  function timesConvertor(_weekdays, _times) {
    const DAYS = {};

    _weekdays.map((day) => {
      if (_times) {
        const isHave = _times.some((time) => time.dayCode === day.code);

        if (isHave) {
          const timeItem = _times.find((time) => time.dayCode === day.code);

          const {
            dayCode: code,
            dayName: name,
            active,
            startTime,
            endTime,
            lunchStartTime,
            lunchEndTime,
          } = timeItem;

          DAYS[code] = {
            name,
            is_rest: !active,
            startTime,
            endTime,
            lunchStartTime,
            lunchEndTime,
          };
        } else {
          DAYS[day.code] = {
            name: day.name,
            is_rest: true,
          };
        }
      } else {
        DAYS[day.code] = {
          name: day.name,
          is_rest: false,
        };
      }
    });

    return DAYS;
  }

  const patchTimes = useCallback(
    (_weekdays) => {
      if (employeeID) {
        callGet(`${apiList.timetable}?id=${employeeID}`).then((res) => {
          if (res?.items?.length > 0) {
            setTimes(timesConvertor(_weekdays, res.items));
            setIsLoading(false);
          } else {
            setTimes(timesConvertor(_weekdays));
            setIsLoading(false);
          }
        });
      } else {
        callGet(`${apiList.timetable}`).then((res) => {
          if (res?.items?.length > 0) {
            setTimes(timesConvertor(_weekdays, res.items));
            setIsLoading(false);
          } else {
            setTimes(timesConvertor(_weekdays));
            setIsLoading(false);
          }
        });
      }
    },
    [employeeID]
  );

  useEffect(() => {
    if (open) {
      callGet(`${apiList.ref}filters=["parent_code","WEEKDAYS"]`).then(
        (res) => {
          if (res?.items?.length > 0) {
            setWeekdays(res.items);

            patchTimes(res.items);
          }
        }
      );
    }
  }, [patchTimes, open]);

  function timeToDecimal(time) {
    if (time && time !== '--:--') {
      const [hours, minutes] = String(time).split(':').map(Number);

      return hours + minutes / 60;
    }
  }

  const activeOnSwitch = (day, checked) => {
    let prev = times;
    prev[day]['is_rest'] = checked;

    setTimes((prev) => ({ ...prev }));

    callPatch(
      `${apiList.timetable}/`,
      { id: employeeID, dayCode: day },
      true
    ).then((res) => {
      if (res.status) {
        // setIsLoading((prev) => !prev);
      }
    });
  };

  const sameTimeOnChange = (key, val) => {
    let prev = sameTimes;
    prev[key] = val;

    const workTime = timeToDecimal(prev[key]);
    const lunchStart = timeToDecimal(prev.lunchStartTime);
    const lunchEnd = timeToDecimal(prev.lunchEndTime);

    if (key === 'startTime') {
      if (workTime > lunchStart) {
        prev.lunchStartTime = null;
      }

      if (workTime > lunchEnd) {
        prev.lunchEndTime = null;
      }
    }

    if (key === 'endTime') {
      if (workTime < lunchStart) {
        prev.lunchStartTime = null;
      }

      if (workTime < lunchEnd) {
        prev.lunchEndTime = null;
      }
    }

    setSameTimes((prev) => ({ ...prev }));
  };

  const continueOnClick = () => {
    const DAYS = {};

    const { startTime, endTime, lunchStartTime, lunchEndTime } = sameTimes;

    weekdays.map((day) => {
      DAYS[day.code] = {
        name: day.name,
        is_rest: false,
        startTime,
        endTime,
        lunchStartTime,
        lunchEndTime,
      };
    });

    setTimes(DAYS);
    setAllSame(false);
  };

  const timeOnChange = (day, key, val) => {
    let prev = times;
    prev[day][key] = val;

    const workTime = timeToDecimal(prev[day][key]);
    const lunchStart = timeToDecimal(prev[day].lunchStartTime);
    const lunchEnd = timeToDecimal(prev[day].lunchEndTime);

    if (key === 'startTime') {
      if (workTime > lunchStart) {
        prev[day].lunchStartTime = null;
      }

      if (workTime > lunchEnd) {
        prev[day].lunchEndTime = null;
      }
    }

    if (key === 'endTime') {
      if (workTime < lunchStart) {
        prev[day].lunchStartTime = null;
      }

      if (workTime < lunchEnd) {
        prev[day].lunchEndTime = null;
      }
    }

    setTimes((prev) => ({ ...prev }));
  };

  const onClose = () => {
    setWeekdays([]);
    setAllSame(false);
    setTimes({});
    setSameTimes({
      startTime: '',
      endTime: '',
      lunchStartTime: '',
      lunchEndTime: '',
    });

    setOpen(false);
  };

  const saveOnClick = () => {
    setIsLoading(true);

    Object.keys(times).map((day, idx) => {
      const { is_rest, startTime, endTime, lunchStartTime, lunchEndTime } =
        times[day];

      if (is_rest === false && startTime && endTime) {
        callPost(
          `${apiList.timetable}/`,
          {
            employeeId: employeeID,
            dayCode: day,
            startTime,
            endTime,
            lunchStartTime,
            lunchEndTime,
          },
          idx !== 0
        ).then((res) => {
          if (res?.status) {
            fetchUserStatus();
            onClose();
          }

          setIsLoading(false);
        });
      }
    });
  };

  return (
    <Modal
      title='Цагийн хуваарь засах'
      open={open}
      titleLeft
      widthFit
      onClose={onClose}
    >
      <div className='w-[260px] sm:w-[480px] lg:w-auto'>
        <div className='flex items-center gap-2 mb-4 my-auto'>
          Долоо хоногийн бүх өдөрөөр тохируулах
          <Switch
            checked={allSame}
            onChange={() => setAllSame((prev) => !prev)}
          />
        </div>

        {allSame ? (
          <div className='flex flex-col sm:flex-row gap-3 sm:gap-6'>
            <div>
              <b className='text-sm'>Ажлын цаг</b>

              <div className='w-full sm:w-[260px] flex'>
                <SelectTimes
                  placeholder='Эхлэх'
                  value={sameTimes.startTime ? sameTimes.startTime : ''}
                  onChange={(sel) => sameTimeOnChange('startTime', sel.value)}
                />

                <SelectTimes
                  placeholder='Дуусах'
                  value={sameTimes.endTime ? sameTimes.endTime : ''}
                  start={sameTimes.startTime}
                  onChange={(sel) => sameTimeOnChange('endTime', sel.value)}
                />
              </div>
            </div>

            <div>
              <b className='text-sm'>Цайны цаг</b>

              <div className='w-full sm:w-[260px] flex'>
                <SelectTimes
                  placeholder='Эхлэх'
                  value={
                    sameTimes.lunchStartTime ? sameTimes.lunchStartTime : null
                  }
                  start={sameTimes.startTime}
                  end={sameTimes.endTime}
                  onChange={(sel) =>
                    sameTimeOnChange('lunchStartTime', sel.value)
                  }
                />

                <SelectTimes
                  placeholder='Дуусах'
                  value={sameTimes.lunchEndTime ? sameTimes.lunchEndTime : null}
                  start={
                    sameTimes.lunchStartTime
                      ? sameTimes.lunchStartTime
                      : sameTimes.startTime
                  }
                  end={sameTimes.endTime}
                  onChange={(sel) =>
                    sameTimeOnChange('lunchEndTime', sel.value)
                  }
                />
              </div>
            </div>
          </div>
        ) : (
          <div className='overflow-auto'>
            <table className='mt-4'>
              <thead className='border'>
                <tr>
                  <th
                    className={[
                      'min-w-36 h-10 border-r border-b',
                      'relative border-b-0',
                    ].join(' ')}
                  >
                    <span className='absolute top-full -translate-x-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium'>
                      Гараг
                    </span>
                  </th>

                  <th
                    className={[
                      'min-w-36 h-10 border-r border-b',
                      'relative border-b-0',
                    ].join(' ')}
                  >
                    <span className='absolute top-full -translate-x-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium whitespace-nowrap'>
                      Амрах эсэх
                    </span>
                  </th>

                  <th
                    className={[
                      'w-36 h-10 bg-gray-300/30 border-b',
                      'relative border-b-0',
                    ].join(' ')}
                  >
                    <span className='absolute left-full -translate-x-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium whitespace-nowrap'>
                      Ажлын цаг
                    </span>
                  </th>
                  <th className='w-36 h-10 bg-gray-300/30 border-r border-b' />

                  <th
                    className={[
                      'w-36 h-10 bg-gray-300/30 border-b',
                      'relative border-b-0',
                    ].join(' ')}
                  >
                    <span className='absolute left-full -translate-x-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium whitespace-nowrap'>
                      Цайны цаг
                    </span>
                  </th>
                  <th className='w-36 h-10 bg-gray-300/30 border-r border-b' />
                </tr>

                <tr>
                  <th className='w-36 h-10 border-r border-b' />

                  <th className='w-36 h-10 border-r border-b' />

                  <th className='w-36 h-10 bg-gray-300/30 text-gray-500 border-r border-t text-sm font-medium'>
                    Эхлэх
                  </th>
                  <th className='w-36 h-10 bg-gray-300/30 text-gray-500 border-r border-b text-sm font-medium'>
                    Дуусах
                  </th>

                  <th className='w-36 h-10 bg-gray-300/30 text-gray-500 border-r border-t text-sm font-medium'>
                    Эхлэх
                  </th>
                  <th className='w-36 h-10 bg-gray-300/30 text-gray-500 border-r border-b text-sm font-medium'>
                    Дуусах
                  </th>
                </tr>
              </thead>

              <tbody>
                {Object.keys(times).map((day) => (
                  <tr key={createUUID()}>
                    <td className='text-gray-500 border text-sm text-center py-3'>
                      {times[day]?.name}
                    </td>

                    <td className='text-gray-300 border text-sm py-3'>
                      {/* ======== Амрах эсэх ======== */}
                      <center>
                        <Switch
                          checked={times[day].is_rest}
                          onChange={(checked) => activeOnSwitch(day, !checked)}
                        />
                      </center>
                    </td>

                    <td className='text-gray-300 border text-sm text-center p-3'>
                      {times[day].is_rest || (
                        <SelectTimes
                          placeholder='Сонгох...'
                          value={
                            times[day]?.startTime ? times[day].startTime : null
                          }
                          onChange={(sel) =>
                            timeOnChange(day, 'startTime', sel.value)
                          }
                        />
                      )}
                    </td>

                    <td className='text-gray-300 border text-sm text-center p-3'>
                      {times[day].is_rest || (
                        <SelectTimes
                          placeholder='Сонгох...'
                          value={
                            times[day]?.endTime ? times[day].endTime : null
                          }
                          start={times[day].startTime}
                          onChange={(sel) =>
                            timeOnChange(day, 'endTime', sel.value)
                          }
                        />
                      )}
                    </td>

                    <td className='text-gray-300 border text-sm text-center p-3'>
                      {times[day].is_rest || (
                        <SelectTimes
                          placeholder='Сонгох...'
                          value={
                            times[day]?.lunchStartTime
                              ? times[day].lunchStartTime
                              : null
                          }
                          start={times[day].startTime}
                          end={times[day].endTime}
                          onChange={(sel) =>
                            timeOnChange(day, 'lunchStartTime', sel.value)
                          }
                        />
                      )}
                    </td>

                    <td className='text-gray-300 border text-sm text-center p-3'>
                      {times[day].is_rest || (
                        <SelectTimes
                          placeholder='Сонгох...'
                          value={
                            times[day]?.lunchEndTime
                              ? times[day].lunchEndTime
                              : null
                          }
                          start={
                            times[day]?.lunchStartTime
                              ? times[day]?.lunchStartTime
                              : times[day].startTime
                          }
                          end={times[day].endTime}
                          onChange={(sel) =>
                            timeOnChange(day, 'lunchEndTime', sel.value)
                          }
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className='flex justify-center gap-3 mt-4'>
        {allSame ? (
          <button onClick={continueOnClick}>Үргэжлүүлэх</button>
        ) : (
          <>
            <button
              className='normal_btn'
              onClick={onClose}
            >
              Болих
            </button>

            <button onClick={saveOnClick}>Хадгалах</button>
          </>
        )}
      </div>
    </Modal>
  );
};

export default ActionTimes;
