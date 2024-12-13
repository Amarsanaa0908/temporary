import { useRouter } from 'next/navigation';
import { GoPlusCircle } from 'react-icons/go';
import { ChannelBox, ChannelLogo } from '@nessprim/planby-pro';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const ChannelsItem = ({ channel, ...rest }) => {
  const router = useRouter();

  const { position, id, profileImg, nickname } = channel;

  const navigationHandler = () => {
    if (id === 'empty') {
      router.push('/settings?from=order');
    }
  };

  return (
    <ChannelBox
      {...rest}
      {...position}
      className='!bg-white border-b border-r'
    >
      <button
        className={[
          'text_btn w-full h-full flex-col gap-1',
          id === 'empty'
            ? 'pointer-events-auto bg-zinc-100 rounded-none'
            : 'pointer-events-none',
        ].join(' ')}
        onClick={navigationHandler}
      >
        {id === 'empty' ? (
          <GoPlusCircle size={38} />
        ) : (
          <ChannelLogo
            className='min-w-12 min-h-12 object-cover rounded-full'
            src={id === 'empty' || IMG_URL + profileImg}
            width={42}
            height={42}
            alt='profile'
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/images/default_avatar.svg';
            }}
          />
        )}

        <b className='text-sm font-medium'>{nickname}</b>
      </button>
    </ChannelBox>
  );
};

export default ChannelsItem;
