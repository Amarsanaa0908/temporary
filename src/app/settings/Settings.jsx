'use client';

import { useEffect, useState } from 'react';
import { USER_ROLES, USER_STATUS } from '@/lib/constants';
import { getUserRole } from '@/lib/auth';
import { Steps } from '@/ui';
import {
  CalendarIcon,
  UsersIcon,
  TimeSettingsIcon,
  InfoIcon,
  ListOutline,
  WorkBagIcon,
} from '@/utils/icons';
import Box from '@/utils/Box';
import { useMainContext } from '@/context/MainContext';
import AdminLayout from '@/layouts/AdminLayout';
import CeoInfo from '@/components/Settings/Info/CeoInfo';
import OrgaInfo from '@/components/Settings/Info/OrgaInfo';
import Career from '@/components/Settings/Career';
import Services from '@/components/Settings/Services';
import Employees from '@/components/Settings/Employees';
import Timetable from '@/components/Settings/Timetable';
import TimeOrder from '@/components/Settings/TimeOrder';

const Settings = ({ title }) => {
  const { userStatus } = useMainContext();
  const IS_CEO = getUserRole() === USER_ROLES.individual;

  const [currentStep, setCurrentStep] = useState(0);

  let initialSteps = [
    {
      icon: (color) => <InfoIcon color={color} />,
      title: IS_CEO ? 'Танилцуулга' : 'Ажлын газар',
      content: IS_CEO ? <CeoInfo /> : <OrgaInfo />,
      isDone: false,
    },
    {
      icon: (color) => <ListOutline color={color} />,
      title: 'Үйлчилгээнүүд',
      content: <Services isCEO={IS_CEO} />,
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
      content: <Timetable isCEO={IS_CEO} />,
      isDone: false,
    },
    {
      icon: (color) => <TimeSettingsIcon color={color} />,
      title: 'Цаг захиалга',
      content: <TimeOrder />,
      isDone: false,
    },
  ];

  if (IS_CEO) {
    initialSteps.splice(2, 1);

    initialSteps.splice(1, 0, {
      icon: (color) => (
        <WorkBagIcon
          color={color}
          size={22}
        />
      ),
      title: 'Карьер',
      content: <Career />,
      isDone: false,
    });
  }

  const [steps, setSteps] = useState(initialSteps);
  const [enableStep, setEnableStep] = useState(0);

  useEffect(() => {
    if (
      userStatus === USER_STATUS.info ||
      userStatus === USER_STATUS.career ||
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
        case USER_STATUS.career:
          stepIdx = 1;
          break;
        case USER_STATUS.service:
          stepIdx = IS_CEO ? 2 : 1;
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

      setSteps((prev) =>
        prev.map((step, idx) => ({ ...step, isDone: idx < stepIdx }))
      );

      setCurrentStep(stepIdx);
      setEnableStep(stepIdx + (steps[stepIdx].isDone ? 1 : 0));
    }

    if (userStatus === USER_STATUS.normal) {
      setSteps((prev) => prev.map((step) => ({ ...step, isDone: true })));
      setEnableStep(5);
    }
  }, [IS_CEO, userStatus]);

  return (
    <AdminLayout>
      <Box title={title}>
        <Steps
          steps={steps}
          current={currentStep}
          enableStep={enableStep}
          normal
          setCurrent={setCurrentStep}
        />
      </Box>
    </AdminLayout>
  );
};

export default Settings;
