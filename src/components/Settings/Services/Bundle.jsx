'use cleint';

import { useState } from 'react';
import moment from 'moment';
import { dateFormats } from '@/lib/constants';
import { Modal, Table } from '@/ui';
import { bundleC } from '@/lib/TableColumns/Admin/User/services/bundleC';
import { apiList, callDelete } from '@/axios/api';
import ActionBundle from '@/components/Modals/Settings/ServiceList/ActionBundle';

const Bundle = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState();
  const [type, setType] = useState('');
  const [openEdit, setOpenEdit] = useState(false);

  const createHandler = () => {
    setData();
    setType('нэмэх');
    setOpenEdit(true);
  };

  const actionsHandler = (key, data) => {
    let _data;

    if (
      moment(data?.endDate).format(dateFormats.WITHOUT_TIME) === '0001-01-01'
    ) {
      _data = { ...data, endDate: null };
    } else {
      const _month = String(moment(data.endDate).get('month') + 1);
      const _day = moment(data.endDate).get('days');

      _data = {
        ...data,
        endDate: `${new Date().getFullYear()}-${_month}-${_day}`,
      };
    }

    switch (key) {
      case 'EDIT':
        setType('засах');
        setData(_data);
        setOpenEdit(true);
        break;

      case 'DELETE':
        Modal.warning({
          content: (
            <p>
              Та "<b>{_data.name}</b>" үйлчилгээг устгах гэж байна!
            </p>
          ),
          yesOnClick: async (id) => {
            setIsLoading(true);

            await callDelete(`${apiList.service}/bundle?id=${_data.id}`);
            Modal.hide(id);

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <>
      <ActionBundle
        type={type}
        data={data}
        open={openEdit}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
        setOpen={setOpenEdit}
      />

      <Table
        api='/service/bundle'
        columns={bundleC}
        loading={isLoading}
        actions={[{ key: 'EDIT' }, { key: 'DELETE' }]}
        createHandler={createHandler}
        actionsHandler={actionsHandler}
      />
    </>
  );
};

export default Bundle;
