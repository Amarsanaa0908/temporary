import { ChannelBox, ChannelLogo } from '@nessprim/planby-pro';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const ChannelsItem = ({ isCEO, channel, ...rest }) => {
  const { position } = channel;

  const data = isCEO
    ? (({ day, dayCode }) => ({ day, dayCode }))(channel)
    : (({ profileImg, nickname }) => ({ profileImg, nickname }))(channel);

  return (
    <ChannelBox
      {...rest}
      {...position}
      className={[
        'linear_effect flex flex-col !bg-white border-b border-r',
        isCEO ? '' : 'gap-1',
      ].join(' ')}
    >
      {isCEO ? (
        <>
          <p className='text-gray-500 leading-none'>{data.day}</p>
          <b>{data.dayCode}</b>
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
