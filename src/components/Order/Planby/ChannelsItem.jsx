import { ChannelBox, ChannelLogo } from '@nessprim/planby-pro';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const ChannelsItem = ({ channel, ...rest }) => {
  const { position, profileImg, nickname } = channel;

  return (
    <ChannelBox
      {...rest}
      {...position}
      className='flex flex-col gap-1 !bg-white border-b border-r transition-all'
    >
      <ChannelLogo
        className='min-w-12 min-h-12 object-cover rounded-full'
        src={IMG_URL + profileImg}
        width={42}
        height={42}
        alt='profile'
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = '/images/default_avatar.svg';
        }}
      />

      <b className='text-sm font-medium'>{nickname}</b>
    </ChannelBox>
  );
};

export default ChannelsItem;
