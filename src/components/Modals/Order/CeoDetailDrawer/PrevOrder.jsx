import { formatAmount } from '@/lib/helper';
import { CalendarIcon, TimeIcon, WalletPackageIcon } from '@/utils/icons';
import Box from '@/utils/Box';

const PrevOrder = () => {
  return (
    <div className='flex flex-col gap-2 text-gray-500'>
      <b>Хууль зүйн зөвлөгөө</b>

      <Box noDivider>
        <ul className='flex flex-col gap-4.5'>
          <li className='flex gap-3'>
            <span className='w-12 h-12 grid place-items-center border rounded-full'>
              <CalendarIcon color='gray' />
            </span>

            <span className='flex flex-col'>
              Үйлчилгээний огноо <b>2025/04/06</b>
            </span>
          </li>

          <li className='flex gap-3 border-y py-3'>
            <span className='w-12 h-12 grid place-items-center border rounded-full'>
              <TimeIcon color='gray' />
            </span>

            <span className='flex flex-col'>
              Цаг <b>10:00 ~ 11:00</b>
            </span>
          </li>

          <li className='flex gap-3'>
            <span className='w-12 h-12 grid place-items-center border rounded-full'>
              <WalletPackageIcon color='gray' />
            </span>

            <span className='flex flex-col'>
              Төлбөр <b>{formatAmount(100000).formatted}</b>
            </span>
          </li>
        </ul>
      </Box>
    </div>
  );
};

export default PrevOrder;
