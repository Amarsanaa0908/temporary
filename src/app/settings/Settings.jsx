'use client';

import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { USER_STATUS } from '@/lib/constants';
import { getUserStatus } from '@/lib/auth';
import {
  CalendarIcon,
  DollIcon,
  UsersIcon,
  SearchingIcon,
  TimeSettingsIcon,
} from '@/utils/icons';
import Box from '@/utils/Box';
import { useMainContext } from '@/context/MainContext';
import { Steps } from '@/ui';
import { apiList, callGet } from '@/axios/api';
import AdminLayout from '@/layouts/AdminLayout';
import OrgaInfo from '@/components/Settings/OrgaInfo';
import Services from '@/components/Settings/Services';
import Employees from '@/components/Settings/Employees';
import Timetable from '@/components/Settings/Timetable';
import TimeOrder from '@/components/Settings/TimeOrder';

const Settings = ({ title }) => {
  const searchParams = useSearchParams();
  const fromAnotherPage = searchParams.get('from');

  const { fetchUserStatus } = useMainContext();

  const [orgaDone, setOrgaDone] = useState(false);
  const [serviceDone, setServiceDone] = useState(false);
  const [employeeDone, setEmpoyeeDone] = useState(false);
  const [timeDone, setTimeDone] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const activeIconColor = 'var(--primary-color)';
  const initialSteps = [
    {
      icon: <DollIcon />,
      activeIcon: <DollIcon color={activeIconColor} />,
      title: 'Ажлын газар',
      content: <OrgaInfo setStepDone={setOrgaDone} />,
      isDone: false,
    },
    {
      icon: <SearchingIcon />,
      activeIcon: <SearchingIcon color={activeIconColor} />,
      title: 'Үйлчилгээнүүд',
      content: <Services setStepDone={setServiceDone} />,
      isDone: false,
    },
    {
      icon: <UsersIcon />,
      activeIcon: <UsersIcon color={activeIconColor} />,
      title: 'Ажилтнууд',
      content: <Employees setStepDone={setEmpoyeeDone} />,
      isDone: false,
    },
    {
      icon: <CalendarIcon />,
      activeIcon: <CalendarIcon color={activeIconColor} />,
      title: 'Цагийн хуваарь',
      content: <Timetable setStepDone={setTimeDone} />,
      isDone: false,
    },
    {
      icon: <TimeSettingsIcon />,
      activeIcon: <TimeSettingsIcon color='var(--primary-color)' />,
      title: 'Цаг захиалга',
      content: (
        <TimeOrder
          setStepDone={setOrderDone}
          setCurrentStep={setCurrentStep}
        />
      ),
      isDone: false,
    },
  ];

  const [steps, setSteps] = useState(initialSteps);
  const [openedStep, setOpenedStep] = useState(0);

  useEffect(() => {
    const userStatus = getUserStatus();

    switch (userStatus) {
      case USER_STATUS.info:
        setCurrentStep(0);
        setOpenedStep(1);
        break;

      case USER_STATUS.service:
        setOrgaDone(true);
        setCurrentStep(1);
        break;

      case USER_STATUS.employee:
        setServiceDone(true);
        setCurrentStep(2);
        break;

      case USER_STATUS.timetable:
        setEmpoyeeDone(true);
        setCurrentStep(3);
        break;

      case USER_STATUS.order:
        setTimeDone(true);
        setCurrentStep(4);
        break;
    }

    if (fromAnotherPage === 'order') {
      setCurrentStep(2);
    }

    if (fromAnotherPage === 'finish') {
      setCurrentStep(4);
    }
  }, [fromAnotherPage]);

  const fetchDatas = useCallback(async () => {
    const orga = await callGet(`${apiList.info}/`);
    const services = await callGet(`${apiList.service}/list`);
    const empList = await callGet(`${apiList.employee}/list`);
    const empInvi = await callGet(`${apiList.employee}/invited`);
    const times = await callGet(apiList.timetable);

    if (orga?.data?.id) {
      setOrgaDone(true);
    }

    if (services?.total > 0) {
      setServiceDone(true);
    }

    if (empList?.total > 0 || empInvi?.total > 0) {
      setEmpoyeeDone(true);
    }

    if (times?.total > 0) {
      setTimeDone(true);
    }

    if (
      orga?.data?.id &&
      services?.total > 0 &&
      (empList?.total > 0 || empInvi?.total > 0) &&
      times?.total > 0
    ) {
      setOrderDone(true);
    }
  }, []);

  useEffect(() => {
    fetchDatas();
  }, [fetchDatas]);

  const getOrgaIsDone = useCallback(() => {
    if (orgaDone) {
      const done = { ...steps[0], isDone: true };
      steps.splice(0, 1, done);

      setSteps(steps);

      if (openedStep < 1) {
        setOpenedStep(1);
      }

      fetchUserStatus();
    }
  }, [orgaDone, openedStep, fetchUserStatus]);

  const getServicesIsDone = useCallback(() => {
    if (serviceDone) {
      const done = { ...steps[1], isDone: true };
      steps.splice(1, 1, done);

      setSteps(steps);

      if (openedStep < 2) {
        setOpenedStep(2);
      }

      fetchUserStatus();
    }
  }, [serviceDone, openedStep, fetchUserStatus]);

  const getEmployeesIsDone = useCallback(async () => {
    if (employeeDone) {
      const done = { ...steps[2], isDone: true };
      steps.splice(2, 1, done);

      setSteps(steps);

      if (openedStep < 3) {
        setOpenedStep(3);
      }

      fetchUserStatus();
    }
  }, [employeeDone, openedStep, fetchUserStatus]);

  const getTimeIsDone = useCallback(() => {
    if (timeDone) {
      const done = { ...steps[3], isDone: true };
      steps.splice(3, 1, done);

      setSteps(steps);

      if (openedStep < 4) {
        setOpenedStep(4);
      }

      fetchUserStatus();
    }
  }, [timeDone, openedStep, fetchUserStatus]);

  const getOrderIsDone = useCallback(() => {
    if (orderDone) {
      const done = { ...steps[4], isDone: true };
      steps.splice(4, 1, done);

      setSteps(steps);

      if (openedStep < 5) {
        setOpenedStep(5);
      }

      fetchUserStatus();
    }
  }, [orderDone, openedStep, fetchUserStatus]);

  useEffect(() => {
    getOrgaIsDone();
    getServicesIsDone();
    getEmployeesIsDone();
    getTimeIsDone();
    getOrderIsDone();
  }, [
    getOrgaIsDone,
    getServicesIsDone,
    getEmployeesIsDone,
    getTimeIsDone,
    getOrderIsDone,
  ]);

  const handleNextClick = () => {
    const last_idx = steps.length - 1;
    const nextStep = currentStep + 1;

    const done = { ...steps[currentStep], isDone: true };
    steps.splice(currentStep, 1, done);

    setSteps(steps);

    currentStep === last_idx || setCurrentStep(nextStep);
    setOpenedStep(nextStep);
  };

  return (
    <AdminLayout>
      <Box title={title}>
        <Steps
          steps={steps}
          current={currentStep}
          opened={openedStep}
          normal
          setCurrent={setCurrentStep}
          nextOnClick={handleNextClick}
        />
      </Box>
    </AdminLayout>
  );
};

export default Settings;
