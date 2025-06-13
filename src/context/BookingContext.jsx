'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';

const BookingContext = createContext(null);

export const BookingProvider = ({ children }) => {
  const searchParams = useSearchParams();
  const orgID = searchParams.get('org');

  const [lastPageIdx, setLastPageIdx] = useState(0);
  const [chosenServices, setChosenServices] = useState([]);
  const [chosenEmployee, setChosenEmployee] = useState('');
  const [chosenTime, setChosenTime] = useState('');
  const [chosenDate, setChosenDate] = useState(
    moment().format(dateFormats.WITHOUT_TIME)
  );

  const getGotoURL = (nextPage) => {
    let url = '#';

    if (orgID && nextPage) {
      url = `/booking/${nextPage}?org=${orgID}`;
    }

    return url;
  };

  return (
    <BookingContext.Provider
      value={useMemo(
        () => ({
          lastPageIdx,
          chosenServices,
          chosenEmployee,
          chosenTime,
          chosenDate,
          getGotoURL,
          setLastPageIdx,
          setChosenServices,
          setChosenEmployee,
          setChosenTime,
          setChosenDate,
        }),
        [
          lastPageIdx,
          chosenServices,
          chosenEmployee,
          chosenTime,
          chosenDate,
          getGotoURL,
          setLastPageIdx,
          setChosenServices,
          setChosenEmployee,
          setChosenTime,
          setChosenDate,
        ]
      )}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBookingContext = () => useContext(BookingContext);
