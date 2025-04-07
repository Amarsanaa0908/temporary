'use client';

import { useState } from 'react';
import { HiChevronDoubleLeft } from 'react-icons/hi';
import {
  ProgramBox,
  ProgramContent,
  ProgramFlex,
  ProgramStack,
  ProgramTitle,
  ProgramText,
  useProgram,
} from '@nessprim/planby-pro';
import { MailDotIcon } from '@/utils/icons';
import DetailDrawer from '@/components/Modals/Order/DetailDrawer';

const ProgramsItem = ({ employees, program, ...rest }) => {
  const [openDetail, setOpenDetail] = useState(false);

  const {
    styles,
    formatTime,
    isMouseEvent,
    set12HoursTimeFormat,
    getRTLSinceTime,
    getRTLTillTime,
    getMouseEvents,
    getMouseEventTempTime,
  } = useProgram({
    ...rest,
    program,
  });

  const dragTime = getMouseEventTempTime();
  const employeeID = program.data?.employeeId;

  const {
    id,
    customerName,
    customerPhoneNumber,
    bundles,
    services,
    since,
    till,
    note,
  } = program.data;

  const sinceTime = formatTime(
    getRTLSinceTime(since),
    set12HoursTimeFormat()
  ).toLowerCase();

  const tillTime = formatTime(
    getRTLTillTime(till),
    set12HoursTimeFormat()
  ).toLowerCase();

  const showMemoModal = (type) => {
    if (rest.handleShowMemoModal) {
      rest.handleShowMemoModal(id, type);
    }
  };

  const showDetailHandler = () => {
    if (employeeID && dragTime.since === sinceTime) {
      setOpenDetail(true);
    }
  };

  return (
    <>
      <DetailDrawer
        open={openDetail}
        id={id}
        employees={employees}
        setIsLoading={rest.handleIsLoading}
        setOpen={setOpenDetail}
        showMemoModal={showMemoModal}
      />

      <ProgramBox
        {...getMouseEvents()}
        width={styles.width}
        style={{
          ...styles.position,
          backgroundColor: 'transparent',
          padding: employeeID ? 2 : 0,
        }}
      >
        <ProgramContent
          className={[
            'relative !border-2 !transition-none !p-2',
            bundles
              ? '!background_img_2 !border-primary/60'
              : '!border-primary/40',
            employeeID ? '' : '!cursor-default !bg-light_grey !rounded-lg',
          ].join(' ')}
          style={{
            background: employeeID && '#f3eefd',
            backgroundImage: employeeID || "url('/images/free_time_bck.svg')",
          }}
          width={styles.width}
        >
          <ProgramFlex className='flex items-center p-1'>
            <ProgramStack>
              <ProgramTitle className='!text-dark'>
                {customerName ? customerName : customerPhoneNumber}
              </ProgramTitle>

              <ProgramText>
                {isMouseEvent
                  ? `${dragTime.since} - ${dragTime.till}`
                  : `${sinceTime} - ${tillTime}`}
              </ProgramText>

              {employeeID && (
                <div className='top-0 flex items-center gap-2 mt-3'>
                  {services?.map((item) => (
                    <ProgramText
                      key={item.id}
                      className='w-fit bg-cyan-500/10 !text-cyan-500 rounded-2xl px-2'
                    >
                      {item.name}
                    </ProgramText>
                  ))}
                </div>
              )}
            </ProgramStack>
          </ProgramFlex>

          <div className='absolute right-2 flex items-center gap-2'>
            {note && (
              <button
                className='normal_btn h-fit bg-transparent outline-transparent rounded-full p-1'
                onClick={() => showMemoModal('order')}
              >
                <MailDotIcon size={16} />
              </button>
            )}

            <button
              className='normal_btn h-auto outline-gray-300 p-[2px] ml-auto'
              onClick={showDetailHandler}
            >
              <HiChevronDoubleLeft
                color='var(--primary-color)'
                size={18}
              />
            </button>
          </div>
        </ProgramContent>
      </ProgramBox>
    </>
  );
};

export default ProgramsItem;
