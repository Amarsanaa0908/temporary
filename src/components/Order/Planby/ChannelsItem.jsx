import { ChannelBox, ChannelLogo } from '@nessprim/planby-pro';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const ChannelsItem = ({ isCEO, channel, ...rest }) => {
  const { position } = channel;

  const data = isCEO
    ? (({ day, dayCode }) => ({ day, dayCode }))(channel)
    : (({ profileImg, nickname }) => ({ profileImg, nickname }))(channel);

  const checkToday = () => {
    if (!isCEO) return false;

    const today = moment().format(dateFormats.WITHOUT_TIME);
    const date = moment(
      new Date(
        new Date().getFullYear(),
        data.day.split('/')[0] - 1,
        data.day.split('/')[1]
      )
    ).format(dateFormats.WITHOUT_TIME);

    return today === date;
  };

  return (
    <ChannelBox
      {...rest}
      {...position}
      className={[
        'linear_effect flex flex-col border-b border-r',
        isCEO ? '' : 'gap-1',
        checkToday() ? '!bg-primary/30 text-white' : '!bg-white',
      ].join(' ')}
    >
      {isCEO ? (
        <>
          <p
            className={[
              'leading-none',
              checkToday() ? '' : 'text-gray-500',
            ].join(' ')}
          >
            {data.day +
              (checkToday()
                ? `, ${String(data.dayCode).slice(0, 2).toLowerCase()}`
                : '')}
          </p>

          {checkToday() ? (
            <p className='bg-white text-primary text-[14.8px] font-medium rounded-full px-2 mt-[6px]'>
              Өнөөдөр
            </p>
          ) : (
            <b>{data.dayCode}</b>
          )}
        </>
      ) : (
        <>
          <ChannelLogo
            className='min-w-12 min-h-12 object-cover rounded-full'
            src={IMG_URL + data.profileImg}
            width={42}
            height={42}
            alt='profile'
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/images/default_avatar.svg';
            }}
          />

          <b className='text-sm font-medium'>{data.nickname}</b>
        </>
      )}
    </ChannelBox>
  );
};

export default ChannelsItem;
