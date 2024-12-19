'use client';

import { useState } from 'react';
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
    isMouseEvent,
    styles,
    formatTime,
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

  const { id, customerName, customerPhoneNumber, services, since, till, note } =
    program.data;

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
        style={{ ...styles.position, padding: employeeID ? 2 : 0 }}
        width={styles.width}
        {...getMouseEvents()}
      >
        <ProgramContent
          className={[
            '!border-2 !border-primary/20 !transition-none !p-2 hover:!border-none',
            employeeID ? '' : '!cursor-default !bg-light_grey !rounded-lg',
          ].join(' ')}
          style={{
            background: employeeID && '#f3eefd',
            backgroundImage: employeeID || "url('/images/free_time_bck.svg')",
          }}
          width={styles.width}
        >
          <ProgramFlex
            className='flex items-center p-1'
            onClick={() => employeeID && setOpenDetail(true)}
          >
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
                <div className='flex items-center gap-2 mt-3'>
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

          {note && (
            <button
              className='normal_btn h-fit bg-transparent border-transparent rounded-full p-1'
              onClick={() => showMemoModal('order')}
            >
              <MailDotIcon />
            </button>
          )}
        </ProgramContent>
      </ProgramBox>
    </>
  );
};

export default ProgramsItem;
