import { CurrentTimeBox, CurrentTimeContent } from '@nessprim/planby-pro';

const CurrentTime = (props) => {
  const {
    time,
    styles: { position },
  } = props;

  return (
    <CurrentTimeBox
      {...position}
      className='planby_current_time absolute !bg-transparent'
    >
      <CurrentTimeContent
        {...props}
        className='!translate-x-full !-translate-y-1/2 !bg-gradient-to-br from-[#b947ff] via-[#4a18d5] to-[#33b3ca]font-medium rounded-full px-2 py-[6px]'
        style={{ color: 'white', lineHeight: 'normal' }}
      >
        {time}
      </CurrentTimeContent>
    </CurrentTimeBox>
  );
};

export default CurrentTime;
