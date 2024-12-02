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
} from 'planby';
// import OrderDetail from '@components/Order/OrderDetail/OrderDetail';

const ProgramsItem = ({ program, ...rest }) => {
  const [openDetail, setOpenDetail] = useState(false);

  const {
    styles,
    formatTime,
    set12HoursTimeFormat,
    getRTLSinceTime,
    getRTLTillTime,
  } = useProgram({
    ...rest,
    program,
  });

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
    <ProgramBox
      style={{ ...styles.position, padding: employeeID ? 4 : 0 }}
      width={styles.width}
    >
      {/* <OrderDetail
        id={id}
        rest={rest}
        openDetail={openDetail}
        handleIsLoading={rest.handleIsLoading}
        detailOnCancel={() => setOpenDetail(false)}
        showMemoModal={showMemoModal}
      /> */}

      <ProgramContent
        className={
          employeeID
            ? 'click_effect hover:shadow-2xl'
            : '!cursor-default !bg-light_grey !rounded-lg'
        }
        style={{
          background: employeeID && '#f3eefd',
          backgroundImage: employeeID || "url('/images/free_time_bck.svg')",
        }}
        width={styles.width}
      >
        <ProgramFlex
          className='flex items-center p-1'
          // draggable={true}
          // onDragEnd={async (e) => console.log('On Drag', e)}
          onClick={() => employeeID && setOpenDetail(true)}
        >
          <ProgramStack>
            <ProgramTitle>
              {customerName ? customerName : customerPhoneNumber}
            </ProgramTitle>

            <ProgramText>
              {sinceTime} - {tillTime}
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
            className='{css.noteBtn}'
            onClick={() => showMemoModal('order')}
          >
            <img
              src='/memo.svg'
              alt='icon'
            />
          </button>
        )}
      </ProgramContent>
    </ProgramBox>
  );
};

export default ProgramsItem;
