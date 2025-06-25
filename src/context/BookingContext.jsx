'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { apiList, callGet, callPatch, callPost } from '@/axios/api';

const BookingContext = createContext(null);

export const BookingProvider = ({ children, orgName }) => {
  const [foundChecking, setFoundChecking] = useState(true);
  const [pageReload, setPageReload] = useState(true);
  const [lastPageIdx, setLastPageIdx] = useState(0);
  const [chosenSerType, setChosenSerType] = useState('');
  const [chosenServices, setChosenServices] = useState([]);
  const [chosenEmployee, setChosenEmployee] = useState({});
  const [chosenTime, setChosenTime] = useState('');
  const [chosenDate, setChosenDate] = useState();

  useEffect(() => {
    callGet(`${apiList.guest}/detail?id=${orgName}`).then((res) => {
      if (res?.status) {
        setFoundChecking(false);
      } else {
        window.location.replace('/not-found');
      }
    });
  }, []);

  const fetchInfo = async (setter) => {
    callGet(`${apiList.guest}/detail?id=${orgName}`).then((res) => {
      if (res?.status) {
        const info = res?.data;

        info &&
          setter({
            ...info,
            introduction: info?.introduction,
            phoneNumber1: info?.phoneNumber,
            phoneNumber2: info?.additionalPhone,
            fb: info?.fbLink,
            ig: info?.igLink,
            address1: info?.address,
            address2: info?.address2,
          });
      }
    });
  };

  const fetchServiceTypes = (setter) => {
    callGet(
      `${apiList.ref}filters=[["parentCode","IN",["SERVICE_CATEGORY"]]]`
    ).then((res) => {
      if (res?.items?.length > 0) {
        setter(res.items);
      }
    });
  };

  const fetchServices = (setter, isAll) => {
    const endPoint =
      `${apiList.guest}/services?id=${orgName}` +
      (chosenSerType ? `&filters=[["category", "${chosenSerType}"]]` : '') +
      (isAll ? '' : '&size=5');

    callGet(endPoint).then((res) => {
      if (res?.items) {
        const { items } = res;

        const data = items.map((item) => ({
          ...item,
          usageAmount: item.comparePrice > 0 ? item.comparePrice : item.price,
        }));

        setter({ data, totalLength: res.total });
      }
    });
  };

  const fetchEmployees = (setter) => {
    callGet(`${apiList.guest}/employee?id=${orgName}`).then((res) => {
      if (res?.items?.length > 0) {
        setter(res.items);
      }
    });
  };

  const fetchTimetable = (setter) => {
    callGet(`${apiList.guest}/timetable?id=${orgName}`).then((res) => {
      if (res?.items?.length > 0) {
        setter(res.items);
      }
    });
  };

  const fetchReviews = (setter, isAll) => {
    callGet(
      `${apiList.guest}/reviews?id=${orgName}` + (isAll ? '' : '&size=6')
    ).then((res) => {
      if (res?.items?.length > 0) {
        setter({ data: res.items, totalLength: res.total });
      }
    });
  };

  const getGotoURL = (gotoPage) => {
    let url = '#';

    if (orgName) {
      url = `/${orgName}/${gotoPage ?? ''}`;
    }

    return url;
  };

  const calculateTotal = () => {
    let total = { duration: 0, price: 0, prePayment: 0 };

    chosenServices.forEach((service) => {
      total.duration += parseInt(service.duration);
      total.price += parseInt(service.usageAmount);
      total.prePayment += parseInt(service.prePayment);
    });

    return total;
  };

  const orderOnSumbit = (values, setIsLoading, setOpenPayBill, setInvoice) => {
    setIsLoading(true);

    const DATA = {
      name: orgName,
      serviceIds: chosenServices.map((service) => service.id),
      employeeId: chosenEmployee.id,
      startDate: `${chosenDate} ${chosenTime}`,
      ...values,
    };

    callPost(`${apiList.guest}/order`, DATA).then((res) => {
      if (res?.status) {
        const { id: orderID, prePayment } = res.data;

        if (parseInt(prePayment) > 0) {
          callPost(`${apiList.guest}/invoice`, {
            id: orderID,
            status: 'active',
          })
            .then((res) => {
              if (res?.status) {
                const _res = JSON.parse(res.data.result);

                setOpenPayBill(true);
                setInvoice({
                  orderID,
                  id: _res.invoice_id,
                  qrCode: _res.qr_image,
                  banks: _res.urls,
                });
              }
            })
            .finally(() => setIsLoading(false));
        } else {
          callPatch(`${apiList.guest}/status`, {
            id: orderID,
            status: 'ORDER_STATUS_ACTIVE',
          }).then((res) => {
            if (res?.status) {
              window.location.replace(`/thanks?id=${orderID}`);
            } else {
              setIsLoading(false);
            }
          });
        }
      }
    });
  };

  return (
    <BookingContext.Provider
      value={{
        APP_TEXT: 'Аппаа татаж захиалгаа хянаарай',
        states: {
          pageReload,
          lastPageIdx,
          chosenSerType,
          chosenServices,
          chosenEmployee,
          chosenTime,
          chosenDate,
        },
        setters: {
          setPageReload,
          setLastPageIdx,
          setChosenSerType,
          setChosenServices,
          setChosenEmployee,
          setChosenTime,
          setChosenDate,
        },
        fetchers: {
          fetchInfo,
          fetchServiceTypes,
          fetchServices,
          fetchEmployees,
          fetchTimetable,
          fetchReviews,
        },
        functions: {
          getGotoURL,
          calculateTotal,
          orderOnSumbit,
        },
      }}
    >
      {foundChecking || children}
    </BookingContext.Provider>
  );
};

export const useBookingContext = () => useContext(BookingContext);
