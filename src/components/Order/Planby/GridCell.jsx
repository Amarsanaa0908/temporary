import { useRouter } from 'next/navigation';
import { GridItem, GridDivider } from '@nessprim/planby-pro';
import moment from 'moment';

const GridCell = ({
  index: gridIdx,
  selectedMonth,
  isDayMode,
  item,
  timelineDividerArray,
  gridDividerProps,
  gridItemClickProps,
}) => {
  const router = useRouter();

  const { onItemClick, onItemDrop, ...dividerProps } = gridDividerProps.props;
  const { left, ...styles } = gridDividerProps.styles;

  const navigationHandler = () => {
    if (item.channel.id === 'empty') {
      router.push('/settings?from=order');
    }
  };

  const convertToTime = () => {
    const hour_idx = gridIdx;
    const channel_idx = item.channel.index;

    let hour = String(hour_idx).padStart(2, 0);

    if (channel_idx > 0) {
      hour = String(hour_idx - channel_idx * 24).padStart(2, 0);
    }

    return hour;
  };

  const convertToIdx = (minute) => {
    const _min = parseInt(minute);

    if (_min < 15) {
      return 0;
    }

    if (_min >= 15 && _min < 30) {
      return 1;
    }

    if (_min >= 30 && _min < 45) {
      return 2;
    }

    if (_min >= 45 && _min < 60) {
      return 3;
    }
  };

  const checkWorkingTime = (minute_idx) => {
    const times = item.channel?.timetable;

    if (selectedMonth && times?.length > 0) {
      const cell_time = convertToTime(minute_idx);

      const day = String(moment(selectedMonth).format('dddd')).toUpperCase();
      const findTable = times.find((item) => item.dayCode === day);

      const openTime = findTable?.startTime;
      const closeTime = findTable?.endTime;

      const _cellTime = cell_time + minute_idx;

      const openHour = String(openTime).split(':')[0];
      const openMin = String(openTime).split(':')[1];
      const _openTime = openHour + convertToIdx(openMin);

      const closeHour = String(closeTime).split(':')[0];
      const closeMin = String(closeTime).split(':')[1];
      const _closeTime = closeHour + (convertToIdx(closeMin) - 1);

      if (_cellTime >= _openTime && _cellTime <= _closeTime) {
        return true;
      }
    }
  };

  return (
    <GridItem
      className='linear_effect'
      style={{ border: 'none' }}
      isDayMode={isDayMode}
      {...item.position}
      {...gridItemClickProps}
    >
      {isDayMode &&
        (item.channel.id === 'empty' ? (
          <button
            className='text_btn w-full h-full !bg-zinc-100 !rounded-none'
            onClick={navigationHandler}
          />
        ) : (
          timelineDividerArray.map((_, index) => (
            <GridDivider
              key={index}
              {...styles}
              {...dividerProps}
              className={
                checkWorkingTime(index)
                  ? 'border-r border-r-zinc-100 border-b border-b-zinc-100 hover:!border-primary/60 hover:rounded'
                  : 'bg-zinc-100 !border-r-white !border-b-white'
              }
              left={left(index)}
              onClick={
                checkWorkingTime(index) ? onItemClick(item, index) : () => {}
              }
              onDrop={onItemDrop(item, index)}
            />
          ))
        ))}
    </GridItem>
  );
};

export default GridCell;
