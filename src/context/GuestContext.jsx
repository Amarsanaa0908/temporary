'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { apiList, callGet } from '@/axios/api';

const GuestContext = createContext(null);

export const GuestProvider = ({ children }) => {
  const searchParams = useSearchParams();
  const orgName = searchParams.get('org');

  const [pageReload, setPageReload] = useState(false);
  const [lastPageIdx, setLastPageIdx] = useState(0);

  const [info, setInfo] = useState();
  const [serviceTypes, setServiceTypes] = useState([]);
  const [services, setServices] = useState([]);

  const [chosenSerType, setChosenSerType] = useState('');
  const [chosenServices, setChosenServices] = useState([]);
  const [chosenEmployee, setChosenEmployee] = useState();
  const [chosenTime, setChosenTime] = useState('');
  const [chosenDate, setChosenDate] = useState(
    moment().format(dateFormats.WITHOUT_TIME)
  );

  useEffect(() => {
    callGet(`${apiList.guest}/detail?id=${orgName}`).then((res) => {
      if (res?.status) {
        setInfo(res.data);
      }
    });

    setServiceTypes([
      { id: '1', name: 'Service Cate1' },
      { id: '2', name: 'Service Cate2' },
      { id: '3', name: 'Service Cate3' },
      { id: '4', name: 'Service Cate4' },
      { id: '5', name: 'Service Cate5' },
      { id: '6', name: 'Service Cate6' },
      { id: '7', name: 'Service Cate7' },
      { id: '8', name: 'Service Cate8' },
      { id: '9', name: 'Service Cate9' },
      { id: '10', name: 'Service Cate10' },
      { id: '11', name: 'Service Cate11' },
      { id: '12', name: 'Service Cate12' },
    ]);

    setServices([
      { id: '1', name: 'Service 1', time: '30', price: '120000' },
      { id: '2', name: 'Service 2', time: '60', price: '100000' },
      { id: '3', name: 'Service 3', time: '60', price: '110000' },
      { id: '4', name: 'Service 4', time: '30', price: '100000' },
      { id: '5', name: 'Service 5', time: '40', price: '140000' },
      { id: '6', name: 'Service 6', time: '40', price: '200000' },
      { id: '7', name: 'Service 7', time: '50', price: '120000' },
      { id: '8', name: 'Service 8', time: '30', price: '180000' },
      { id: '9', name: 'Service 9', time: '30', price: '5000' },
      { id: '10', name: 'Service 10', time: '60', price: '80000' },
      { id: '11', name: 'Service 11', time: '40', price: '210000' },
      { id: '12', name: 'Service 12', time: '30', price: '120000' },
    ]);
  }, []);

  const getGotoURL = (gotoPage) => {
    let url = '#';

    if (orgName) {
      url = `/guest/${gotoPage ?? ''}?org=${orgName}`;
    }

    return url;
  };

  const calculateTotal = () => {
    let total = { price: 0, duration: 0 };

    chosenServices.forEach((service) => {
      total.price += parseInt(service.price);
      total.duration += parseInt(service.time);
    });

    return total;
  };

  return (
    <GuestContext.Provider
      value={useMemo(
        () => ({
          APP_TEXT: 'Аппаа татаж захиалгаа хянаарай',
          pageReload,
          lastPageIdx,
          info,
          serviceTypes,
          services,
          chosenSerType,
          chosenServices,
          chosenEmployee,
          chosenTime,
          chosenDate,
          getGotoURL,
          setPageReload,
          setLastPageIdx,
          setChosenSerType,
          setChosenServices,
          setChosenEmployee,
          setChosenTime,
          setChosenDate,
          calculateTotal,
        }),
        [
          pageReload,
          lastPageIdx,
          info,
          serviceTypes,
          services,
          chosenSerType,
          chosenServices,
          chosenEmployee,
          chosenTime,
          chosenDate,
          getGotoURL,
          setPageReload,
          setLastPageIdx,
          setChosenSerType,
          setChosenServices,
          setChosenEmployee,
          setChosenTime,
          setChosenDate,
          calculateTotal,
        ]
      )}
    >
      {children}
    </GuestContext.Provider>
  );
};

export const useGuestContext = () => useContext(GuestContext);
