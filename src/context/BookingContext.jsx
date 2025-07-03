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
        setter(res.data);
      }
    });
  };

  const fetchServiceTypes = async (setter) => {
    callGet(`${apiList.guest}/detail?id=${orgName}`).then((res) => {
      if (res?.status) {
        const { categories } = res.data;

        setter(categories);
      }
    });
  };

  const orderServiceToTop = (allServices) => {
    const chosenID = chosenServices[0].id;

    return [...allServices].sort(
      (a, b) => (b.id === chosenID) - (a.id === chosenID)
    );
  };

  const fetchServices = (setter, isAll, ofEmployee) => {
    const getFilters = () => {
      let filters = '';

      if (chosenSerType || chosenEmployee?.id) {
        filters =
          '&filters=[' +
          (chosenSerType ? `["subCategory", "${chosenSerType}"]` : '');

        if (ofEmployee) {
          filters +=
            (chosenSerType && chosenEmployee?.id ? ', ' : '') +
            chosenEmployee?.id
              ? `["employeeId", "${chosenEmployee.id}"]`
              : '';
        }

        filters += ']';
      }

      return filters;
    };

    let sizeEndPoint = '';

    isAll || (sizeEndPoint = '&size=5');
    ofEmployee && (sizeEndPoint = '');

    const endPoint =
      `${apiList.guest}/services${
        ofEmployee ? '/employee' : ''
      }?id=${orgName}` +
      getFilters() +
      sizeEndPoint;

    callGet(endPoint).then((res) => {
      if (res?.items) {
        const { items } = res;

        let data = items.map((item) => ({
          ...item,
          usageAmount: item.comparePrice > 0 ? item.comparePrice : item.price,
        }));

        ofEmployee && (data = orderServiceToTop(data));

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

  const fetchEmployeeServices = (setter) => {
    if (chosenServices?.length > 0 && chosenServices[0].id) {
      callGet(
        `${apiList.guest}/employee/service?id=${orgName}&filters=[["serviceId","${chosenServices[0].id}"]]`
      ).then((res) => {
        if (res?.items?.length > 0) {
          setter(res.items);
        }
      });
    }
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
          fetchEmployeeServices,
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
