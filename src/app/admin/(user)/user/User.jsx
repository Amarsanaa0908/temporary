'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SlDocs } from 'react-icons/sl';
import { Modal, Photo, Table } from '@/ui';
import { userC } from '@/lib/TableColumns/Admin/User/userC';
import { getIfEmpty } from '@/lib/helper';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';

const User = ({ title }) => {
  const router = useRouter();

  const { showAlert } = useAlert();

  const [isLoading, setIsLoading] = useState(false);
  const [openDoc, setOpenDoc] = useState(false);
  const [docs, setDocs] = useState([]);
  const [id, setID] = useState('');

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'DOC':
        setOpenDoc(true);
        setDocs(data.images);
        break;

      case 'DELETE':
        setID(data.id);

        showAlert({
          content: (
            <p>
              Та "<b>{data.name ? data.name : data.username}</b>" харилцагчийг
              устгах гэж байна!
            </p>
          ),
          yesText: 'Устгах',
          noText: 'Хаах',
          borderColor: 'red',
          onYes: async () => {
            setIsLoading(true);

            await callDelete(`${apiList.admin}/?id=${id}`);

            setIsLoading(false);
          },
        });
        break;
    }
  };

  return (
    <AdminLayout>
      <Modal
        title='Бичиг баримт'
        open={openDoc}
        widthFit
        onClose={() => setOpenDoc(false)}
      >
        {docs?.length > 0 ? (
          <div className='grid lg:grid-cols-2 gap-4 pb-6'>
            {docs.map((doc) => (
              <Photo
                key={doc.id}
                className='w-full sm:w-[400px]'
                image={doc}
              />
            ))}
          </div>
        ) : (
          getIfEmpty()
        )}
      </Modal>

      <Box
        title={title}
        noDivider
      >
        <Table
          api='/admin/user'
          columns={userC}
          loading={isLoading}
          actions={[
            {
              key: 'DOC',
              icon: <SlDocs size={16} />,
              label: 'Бичиг баримт',
            },
            { key: 'DELETE' },
          ]}
          actionsHandler={actionsHandler}
          rowOnClick={(data) => router.push(`/admin/user/${data.id}`)}
        />
      </Box>
    </AdminLayout>
  );
};

export default User;
