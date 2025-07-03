import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { formatAmount, getIfEmpty } from '@/lib/helper';
import { CalendarIcon, TimeIcon, WalletPackageIcon } from '@/utils/icons';
import Box from '@/utils/Box';

const PrevOrder = ({ data }) => {
  return (
    <div className='flex flex-col gap-2 text-gray-500'>
      <b>{getIfEmpty(data?.lastServiceName, true)}</b>

      <Box noDivider>
        {data?.lastOrderStart &&
        data?.lastOrderEnd &&
        parseInt(data?.prePayment) > 0 ? (
          <ul className='flex flex-col gap-4.5'>
            <li className='flex gap-3'>
              <span className='w-12 h-12 grid place-items-center border rounded-full'>
                <CalendarIcon color='gray' />
              </span>

              <span className='flex flex-col'>
                Үйлчилгээний огноо
                <b>
                  {data?.lastOrderStart &&
                    moment(data.lastOrderStart).format(
                      dateFormats.WITHOUT_TIME
                    )}
                </b>
              </span>
            </li>

            <li className='flex gap-3 border-y py-3'>
              <span className='w-12 h-12 grid place-items-center border rounded-full'>
                <TimeIcon color='gray' />
              </span>

              <span className='flex flex-col'>
                Цаг
                <b>
                  {data?.lastOrderStart &&
                    data?.lastOrderEnd &&
                    moment(data.lastOrderStart).format('HH:mm') +
                      ' ~ ' +
                      moment(data.lastOrderEnd).format('HH:mm')}
                </b>
              </span>
            </li>

            <li className='flex gap-3'>
              <span className='w-12 h-12 grid place-items-center border rounded-full'>
                <WalletPackageIcon color='gray' />
              </span>

              <span className='flex flex-col'>
                Төлбөр <b>{formatAmount(data?.lastPayment).formatted}</b>
              </span>
            </li>
          </ul>
        ) : (
          <center>Хоосон байна</center>
        )}
      </Box>
    </div>
  );
};

export default PrevOrder;
