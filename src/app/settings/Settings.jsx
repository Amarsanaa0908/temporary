'use client';

import { useEffect, useState } from 'react';
// import { useSearchParams } from 'next/navigation';
import { USER_STATUS } from '@/lib/constants';
// import { fetchUserStatus } from '@/lib/helper';
import { Steps } from '@/ui';
import {
  CalendarIcon,
  UsersIcon,
  TimeSettingsIcon,
  InfoIcon,
  ListOutline,
} from '@/utils/icons';
import Box from '@/utils/Box';
import { useMainContext } from '@/context/MainContext';
import AdminLayout from '@/layouts/AdminLayout';
import OrgaInfo from '@/components/Settings/OrgaInfo';
import Services from '@/components/Settings/Services';
import Employees from '@/components/Settings/Employees';
import Timetable from '@/components/Settings/Timetable';
import TimeOrder from '@/components/Settings/TimeOrder';

const Settings = ({ title }) => {
  const { userStatus } = useMainContext();

  // const searchParams = useSearchParams();
  // const fromAnotherPage = searchParams.get('from');

  const [currentStep, setCurrentStep] = useState(0);

  const initialSteps = [
    {
      icon: (color) => <InfoIcon color={color} />,
      title: 'Ажлын газар',
      content: <OrgaInfo />,
      isDone: false,
    },
    {
      icon: (color) => <ListOutline color={color} />,
      title: 'Үйлчилгээнүүд',
      content: <Services />,
      isDone: false,
    },
    {
      icon: (color) => <UsersIcon color={color} />,
      title: 'Ажилтнууд',
      content: <Employees />,
      isDone: false,
    },
    {
      icon: (color) => <CalendarIcon color={color} />,
      title: 'Цагийн хуваарь',
      content: <Timetable />,
      isDone: false,
    },
    {
      icon: (color) => <TimeSettingsIcon color={color} />,
      title: 'Цаг захиалга',
      content: <TimeOrder />,
      isDone: false,
    },
  ];

  const [steps, setSteps] = useState(initialSteps);
  const [openedStep, setOpenedStep] = useState(0);

  useEffect(() => {
    if (
      userStatus === USER_STATUS.info ||
      userStatus === USER_STATUS.service ||
      userStatus === USER_STATUS.employee ||
      userStatus === USER_STATUS.timetable ||
      userStatus === USER_STATUS.order
    ) {
      let stepIdx = 0;

      switch (userStatus) {
        case USER_STATUS.info:
          stepIdx = 0;
          break;
        case USER_STATUS.service:
          stepIdx = 1;
          break;
        case USER_STATUS.employee:
          stepIdx = 2;
          break;
        case USER_STATUS.timetable:
          stepIdx = 3;
          break;
        case USER_STATUS.order:
          stepIdx = 4;
          break;
      }

      // if (fromAnotherPage === 'order') {
      //   stepIdx = Math.max(stepIdx, 2);
      // } else if (fromAnotherPage === 'finish') {
      //   stepIdx = Math.max(stepIdx, 4);
      // }

      setSteps((prev) =>
        prev.map((step, idx) => ({ ...step, isDone: idx < stepIdx }))
      );

      setCurrentStep(stepIdx);
      setOpenedStep(stepIdx + (steps[stepIdx].isDone ? 1 : 0));
    }

    if (userStatus === USER_STATUS.normal) {
      setSteps((prev) => prev.map((step) => ({ ...step, isDone: true })));
      setOpenedStep(5);
    }
  }, [userStatus]);

  return (
    <AdminLayout>
      <Box title={title}>
        <Steps
          steps={steps}
          current={currentStep}
          opened={openedStep}
          normal
          setCurrent={setCurrentStep}
        />
      </Box>
    </AdminLayout>
  );
};

export default Settings;
