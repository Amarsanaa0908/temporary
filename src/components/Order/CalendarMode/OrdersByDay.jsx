import { Epg, Layout, useEpg } from '@nessprim/planby-pro';
import { v4 as uuid } from 'uuid';
import moment from 'moment';
import { PLANBY_DEFAULT_SIZE } from '@/lib/constants';
import ChannelsItem from '../Planby/ChannelsItem';
import GridCell from '../Planby/GridCell';
import ProgramsItem from '../Planby/ProgramsItem';
import CurrentTime from '../Planby/CurentTime';

const OrdersByDay = ({
  isLoading,
  calendarSize,
  employees,
  orders,
  startDate,
  setIsLoading,
  showMemoModal,
}) => {
  const _employees = [
    ...employees,
    {
      id: 'empty',
      uuid: uuid(),
      nickname: 'Ажилтан нэмэх',
    },
  ];

  const { getEpgProps, getLayoutProps } = useEpg({
    channels: _employees,
    epg: orders,
    startDate: startDate
      ? moment(startDate).format('YYYY-MM-DDT00:00:00')
      : moment().format('YYYY-MM-DDT00:00:00'),
    isCurrentTime: true,
    isVerticalMode: true,
    itemHeight: 200,
    dayWidth: calendarSize,
    grid: { enabled: true },
    dnd: {
      enabled: true,
      mode: 'multi-rows',
      onDnDMouseUp: async (event) => {
        // Event object contains new since and till values of the dragged program
        // event = { id, since, till, targetChannelUuid, data }
        console.log('onDnDMouseUp', event);

        return true; // true or false
      },
      onDnDSuccess: (event) => {
        // event = { channelUuid, id, index, title, description, since, till, image, channelIndex, channelPosition }
        console.log('onDnDSuccess', event);
      },
    },
    theme: {
      primary: {
        600: 'white',
        900: 'white',
      },
      grey: { 300: 'black' },
      gradient: {
        blue: {
          300: '',
          600: '',
          900: '',
        },
      },
      text: {
        grey: {
          300: 'gray',
          500: 'gray',
        },
      },
    },
  });

  return (
    <div
      className={[
        'border-t -mx-4.5 -mb-4.5',
        calendarSize < PLANBY_DEFAULT_SIZE ? 'small_planby' : '',
      ].join(' ')}
      style={{ height: 'calc(100vh - 212px)' }}
    >
      <Epg
        {...getEpgProps()}
        className='!p-0'
        isLoading={isLoading}
        loader={
          <div className='absolute z-10 w-full h-full grid place-content-center bg-white'>
            <span className='load_spinner w-6' />
          </div>
        }
      >
        <Layout
          {...getLayoutProps()}
          renderCurrentTime={(props) => <CurrentTime {...props} />}
          renderChannel={({ channel, ...rest }) => (
            <ChannelsItem
              key={channel.id}
              channel={channel}
              {...rest}
            />
          )}
          renderGridCell={({ id, ...rest }) => (
            <GridCell
              key={id}
              startDate={startDate}
              {...rest}
            />
          )}
          renderProgram={({ program, ...rest }) => (
            <ProgramsItem
              key={program.data.id}
              employees={employees}
              program={program}
              handleIsLoading={setIsLoading}
              handleShowMemoModal={showMemoModal}
              {...rest}
            />
          )}
        />
      </Epg>
    </div>
  );
};

export default OrdersByDay;
