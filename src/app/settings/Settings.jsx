'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  CalendarIcon,
  DollIcon,
  UsersIcon,
  SearchingIcon,
  TimeSettingsIcon,
} from '@/utils/icons';
import Box from '@/utils/Box';
import { Steps } from '@/ui';
import { apiList, callGet } from '@/axios/api';
import AdminLayout from '@/layouts/AdminLayout';
import OrgaInfo from '@/components/Settings/OrgaInfo';
import Services from '@/components/Settings/Services';
import Employees from '@/components/Settings/Employees';
import Timetable from '@/components/Settings/Timetable';
import TimeOrder from '@/components/Settings/TimeOrder';

const Settings = ({ title }) => {
  const activeIconColor = 'var(--primary-color)';
  const initialSteps = [
    {
      icon: <DollIcon />,
      activeIcon: <DollIcon color={activeIconColor} />,
      title: 'Ажлын газар',
      content: <OrgaInfo />,
      isDone: false,
    },
    {
      icon: <SearchingIcon />,
      activeIcon: <SearchingIcon color={activeIconColor} />,
      title: 'Үйлчилгээнүүд',
      content: <Services />,
      isDone: false,
    },
    {
      icon: <UsersIcon />,
      activeIcon: <UsersIcon color={activeIconColor} />,
      title: 'Ажилтнууд',
      content: <Employees />,
      isDone: false,
    },
    {
      icon: <CalendarIcon />,
      activeIcon: <CalendarIcon color={activeIconColor} />,
      title: 'Цагийн хуваарь',
      content: <Timetable />,
      isDone: false,
    },
    {
      icon: <TimeSettingsIcon />,
      activeIcon: <TimeSettingsIcon color='var(--primary-color)' />,
      title: 'Цаг захиалга',
      content: <TimeOrder />,
      isDone: false,
    },
  ];

  const [steps, setSteps] = useState(initialSteps);
  const [currentStep, setCurrentStep] = useState(0);
  const [openedStep, setOpenedStep] = useState(0);

  const getOrgaIsDone = useCallback(() => {
    callGet(`${apiList.info}/`).then((res) => {
      if (res?.status) {
        if (res?.data) {
          const done = { ...steps[0], isDone: true };
          steps.splice(0, 1, done);

          setSteps(steps);

          if (openedStep < 1) {
            setOpenedStep(1);
          }
        }
      }
    });
  }, [openedStep]);

  const getServicesIsDone = useCallback(() => {
    callGet(`${apiList.service}/list`).then((res) => {
      if (res?.items?.length > 0) {
        const done = { ...steps[1], isDone: true };
        steps.splice(1, 1, done);

        setSteps(steps);

        if (openedStep < 2) {
          setOpenedStep(2);
        }
      }
    });
  }, [openedStep]);

  const getEmployeesIsDone = useCallback(async () => {
    const listRes = await callGet(`${apiList.employee}/list`);
    const invitedRes = await callGet(`${apiList.employee}/invited`);

    if (listRes?.items?.length > 0 && invitedRes?.items?.length > 0) {
      const done = { ...steps[2], isDone: true };
      steps.splice(2, 1, done);

      setSteps(steps);

      if (openedStep < 3) {
        setOpenedStep(3);
      }
    }
  }, [openedStep]);

  const getTimetableIsDone = useCallback(() => {
    callGet(`${apiList.timetable}`).then((res) => {
      if (res?.items?.length > 0) {
        const done = { ...steps[3], isDone: true };
        steps.splice(3, 1, done);

        setSteps(steps);

        if (openedStep < 4) {
          setOpenedStep(4);
        }
      }
    });
  }, [openedStep]);

  const getOrderIsDone = useCallback(() => {
    callGet(`${apiList.order}/conf/`).then((res) => {
      if (res?.status) {
        const done = { ...steps[4], isDone: true };
        steps.splice(4, 1, done);

        setSteps(steps);

        if (openedStep < 5) {
          setOpenedStep(5);
        }
      }
    });
  }, [openedStep]);

  useEffect(() => {
    getOrgaIsDone();
    getServicesIsDone();
    getEmployeesIsDone();
    getTimetableIsDone();
    getOrderIsDone();
  }, [
    getOrgaIsDone,
    getServicesIsDone,
    getEmployeesIsDone,
    getTimetableIsDone,
    getOrderIsDone,
  ]);

  const handleNextClick = () => {
    const last_idx = steps.length - 1;
    const nextStep = currentStep + 1;

    // setSteps((prev) =>
    //   prev.map((step, idx) => {
    //     if (idx === currentStep || idx < currentStep) {
    //       return { ...step, isDone: true };
    //     } else {
    //       return step;
    //     }
    //   })
    // );

    const done = { ...steps[currentStep], isDone: true };
    steps.splice(currentStep, 1, done);

    setSteps(steps);

    currentStep === last_idx || setCurrentStep(nextStep);
    setOpenedStep(nextStep);
  };

  return (
    <AdminLayout>
      <Box
        title={title}
        noDivider
      >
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
