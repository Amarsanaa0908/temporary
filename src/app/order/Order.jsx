'use client';

import { useState } from 'react';
import { TbCirclePlus } from 'react-icons/tb';
import moment from 'moment';
import { dateFormats, USER_STATUS } from '@/lib/constants';
import { copyClipboard } from '@/lib/helper';
import Box from '@/utils/Box';
import { LinkIcon } from '@/utils/icons';
import { Tooltip } from '@/ui';
import { useMainContext } from '@/context/MainContext';
import { OrderProvider, useOrderContext } from '@/context/OrderContext';
import AdminLayout from '@/layouts/AdminLayout';
import ContentCeo from '@/components/Order/ContentCeo';
import ContentStaff from '@/components/Order/ContentStaff';

const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE;

const OrderContent = ({ title }) => {
  const { userInfo, userStatus } = useMainContext();
  const {
    constants: { timeMonthLabel },
    states: { isCEO },
    setters: { setIsLoading, setSelectedMonth, setTimeFilter },
    handlers: { handleVisibleActionDrawer },
  } = useOrderContext();

  const [openMeetAdd, setOpenAddMeet] = useState(false);

  const createOrderOnclick = () => {
    if (isCEO) {
      setOpenAddMeet(true);
    } else {
      if (userStatus === USER_STATUS.inactive) {
        Modal.warning({
          width: 520,
          title: 'Таны үйлчилгээний эрхийг хаасан байна',
          content: `Та info@timex.mn имэйл хаягт имэйл илгээж эсвэл ${CONTACT_PHONE} утасны дугаарт хандан лавлана уу.`,
          yesText: 'Ойлголоо',
          hideNoButton: true,
          yesOnClick: Modal.hide,
        });
      } else {
        handleVisibleActionDrawer('add');
      }
    }
  };

  const copyOrgaLinkHandler = () => {
    const DOMAIN = process.env.NEXT_PUBLIC_DOMAIN;

    copyClipboard(`${DOMAIN}/${userInfo.slug}`);
  };

  const calendarOnChange = (date) => {
    setIsLoading(true);
    setSelectedMonth(date);
  };

  const timeFilterOnChange = (value) => {
    if (value === timeMonthLabel) {
      setTimeFilter(value);
    } else {
      setIsLoading(true);

      setSelectedMonth(moment().format(dateFormats.WITH_TIME));
      setTimeFilter(value);
    }
  };

  return (
    <AdminLayout>
      <Box
        title={title}
        subtitle={`Бүх ${isCEO ? '' : 'ажилтны'} захиалгууд`}
        right={
          <div className='flex items-center gap-2'>
            <Tooltip
              content='Холбоос хуулах'
              placement='left'
            >
              <button
                className='normal_btn h-auto p-[6px] outline-primary'
                onClick={copyOrgaLinkHandler}
              >
                <LinkIcon size={20} />
              </button>
            </Tooltip>
            <button
              className='gap-1 px-[6px]'
              onClick={createOrderOnclick}
            >
              <TbCirclePlus size={20} />
              Захиалга нэмэх
            </button>
          </div>
        }
        noBodyPadding
      >
        {isCEO ? (
          <ContentCeo
            openMeetAdd={openMeetAdd}
            setOpenAddMeet={setOpenAddMeet}
            calendarOnChange={calendarOnChange}
            timeFilterOnChange={timeFilterOnChange}
          />
        ) : (
          <ContentStaff
            calendarOnChange={calendarOnChange}
            timeFilterOnChange={timeFilterOnChange}
          />
        )}
      </Box>
    </AdminLayout>
  );
};

const Order = ({ title }) => (
  <OrderProvider>
    <OrderContent title={title} />
  </OrderProvider>
);

export default Order;
