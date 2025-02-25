'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PiFileDoc } from 'react-icons/pi';
import { Modal, Photo, Table } from '@/ui';
import { userC } from '@/lib/TableColumns/Admin/User/userC';
import { getIfEmpty } from '@/lib/helper';
import { apiList, callDelete } from '@/axios/api';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';

const UserList = ({ title }) => {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [openDoc, setOpenDoc] = useState(false);
  const [docs, setDocs] = useState([]);

  const actionsHandler = (key, data) => {
    switch (key) {
      case 'DOC':
        setOpenDoc(true);
        setDocs(data.images);
        break;

      case 'DELETE':
        Modal.warning({
          content: (
            <p>
              Та "<b>{data.name ? data.name : data.username}</b>" харилцагчийг
              устгах гэж байна!
            </p>
          ),
          yesOnClick: async (id) => {
            setIsLoading(true);

            await callDelete(`${apiList.admin}/?id=${data.id}`);
            Modal.hide(id);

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
              icon: <PiFileDoc size={20} />,
              label: 'Бичиг баримт',
            },
            { key: 'DELETE' },
          ]}
          actionsHandler={actionsHandler}
          rowOnClick={(data) => router.push(`/admin/user/list/${data.id}`)}
        />
      </Box>
    </AdminLayout>
  );
};

export default UserList;
