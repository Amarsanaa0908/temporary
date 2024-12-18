'use client';

import { useState } from 'react';
import { Tabs } from '@/ui';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';
import General from '@/components/Admin/UserInfos/General';
import ParentCompany from '@/components/Admin/UserInfos/ParentCompany';
import BranchCompany from '@/components/Admin/UserInfos/BranchCompany';
import Organization from '@/components/Admin/UserInfos/Organization';
import Services from '@/components/Admin/UserInfos/Services';
import Employee from '@/components/Admin/UserInfos/Employee';
import Timetable from '@/components/Admin/UserInfos/Timetable';
import TimeOrderTab from '@/components/Admin/UserInfos/TimeOrderTab';
import Memo from '@/components/Admin/UserInfos/Memo';

const Info = ({ userID, title }) => {
  const [userType, setUserType] = useState('');
  /* === userType ===
    - PERSON
    - ORG_BRANCH
    - BRANCH
    - ORG
   ================== */

  const TAB_DATAS = [
    {
      title: 'Ерөнхий',
      content: (
        <General
          userID={userID}
          setUserType={setUserType}
        />
      ),
    },

    userType === 'BRANCH' && {
      title: 'Толгой компани',
      content: <ParentCompany userID={userID} />,
    },

    userType === 'ORG_BRANCH' && {
      title: 'Салбар компани',
      content: <BranchCompany userID={userID} />,
    },

    { title: 'Ажлын газар', content: <Organization userID={userID} /> },
    { title: 'Үйлчилгээ', content: <Services userID={userID} /> },
    { title: 'Ажилтан', content: <Employee userID={userID} /> },
    { title: 'Цагийн хуваарь', content: <Timetable userID={userID} /> },
    { title: 'Цаг захиалга', content: <TimeOrderTab userID={userID} /> },

    userType !== 'ORG_BRANCH' && {
      title: 'Тэмдэглэл',
      content: <Memo userID={userID} />,
    },
  ];

  return (
    <AdminLayout>
      <Box
        title={title}
        noDivider
      >
        <Tabs tabs={TAB_DATAS} />
      </Box>
    </AdminLayout>
  );
};

export default Info;
