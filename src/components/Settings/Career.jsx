'use client';

import { useState } from 'react';
import { FiPlusCircle } from 'react-icons/fi';
import moment from 'moment';
import { educationC } from '@/lib/TableColumns/Career/educationC';
import { experienceC } from '@/lib/TableColumns/Career/experienceC';
import { awardC } from '@/lib/TableColumns/Career/awardC';
import { apiList, callDelete } from '@/axios/api';
import { Modal, Table } from '@/ui';
import EducationAction from '../Modals/Settings/Career/EducationAction';
import WorkAction from '../Modals/Settings/Career/WorkAction';
import PrizeAction from '../Modals/Settings/Career/PrizeAction';

const Career = () => {
  const [openEdu, setOpenEdu] = useState(false);
  const [openWork, setOpenWork] = useState(false);
  const [openPrize, setOpenPrize] = useState(false);
  const [data, setData] = useState();
  const [loadingEdu, setLoadingEdu] = useState(false);
  const [loadingWork, setLoadingWork] = useState(false);
  const [loadingPrize, setLoadingPrize] = useState(false);

  const actionsHandler = (key, data, type) => {
    switch (key) {
      case 'EDIT':
        switch (type) {
          case 'edu':
            setOpenEdu(true);
            break;
          case 'work':
            setOpenWork(true);
            break;
          case 'award':
            setOpenPrize(true);
            break;
        }

        let _data = data;

        if (type === 'edu' || type === 'work') {
          _data = {
            ...data,
            date: [
              moment(data.startDate).format('YYYY-MM'),
              moment(data.endDate).format('YYYY-MM'),
            ],
          };
        }

        setData(_data);
        break;

      case 'DELETE':
        Modal.warning({
          content: 'Та устгахдаа итгэлтэй байна уу?',
          yesOnClick: async (id) => {
            let urlLast;

            switch (type) {
              case 'edu':
                urlLast = 'education';
                setLoadingEdu(true);
                break;
              case 'work':
                urlLast = 'experience';
                setLoadingWork(true);
                break;
              case 'award':
                urlLast = 'prize';
                setLoadingPrize(true);
                break;
            }

            await callDelete(`${apiList.ceo}/${urlLast}?id=${data.id}`);
            Modal.hide(id);

            switch (type) {
              case 'edu':
                setLoadingEdu(false);
                break;
              case 'work':
                setLoadingWork(false);
                break;
              case 'award':
                setLoadingPrize(false);
                break;
            }
          },
        });
        break;
    }
  };

  return (
    <ul className='flex flex-col gap-8'>
      <EducationAction
        open={openEdu}
        data={data}
        setOpen={setOpenEdu}
        setData={setData}
        setIsLoading={setLoadingEdu}
      />

      <WorkAction
        open={openWork}
        data={data}
        setOpen={setOpenWork}
        setData={setData}
        setIsLoading={setLoadingWork}
      />

      <PrizeAction
        open={openPrize}
        data={data}
        setOpen={setOpenPrize}
        setData={setData}
        setIsLoading={setLoadingPrize}
      />

      <li>
        <div className='flex justify-between items-end pl-2 mb-[10px]'>
          <b>Боловсрол</b>

          <button onClick={() => setOpenEdu(true)}>
            <FiPlusCircle size={16} /> Нэмэх
          </button>
        </div>

        <Table
          api='/ceo/education'
          columns={educationC}
          loading={loadingEdu}
          actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
          noFilter
          noPagination
          actionsHandler={(key, data) => actionsHandler(key, data, 'edu')}
        />
      </li>

      <li>
        <div className='flex justify-between items-end pl-2 mb-[10px]'>
          <b>Ажлын туршлага</b>

          <button onClick={() => setOpenWork(true)}>
            <FiPlusCircle size={16} /> Нэмэх
          </button>
        </div>

        <Table
          api='/ceo/experience'
          columns={experienceC}
          loading={loadingWork}
          actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
          noFilter
          noPagination
          actionsHandler={(key, data) => actionsHandler(key, data, 'work')}
        />
      </li>

      <li>
        <div className='flex justify-between items-end pl-2 mb-[10px]'>
          <b>Гавъяа, шагнал, цол</b>

          <button onClick={() => setOpenPrize(true)}>
            <FiPlusCircle size={16} /> Нэмэх
          </button>
        </div>

        <Table
          api='/ceo/prize'
          columns={awardC}
          loading={loadingPrize}
          actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
          noFilter
          noPagination
          actionsHandler={(key, data) => actionsHandler(key, data, 'award')}
        />
      </li>
    </ul>
  );
};

export default Career;
