'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { SlDocs } from 'react-icons/sl';
import Modal from 'react-minimal-modal';
import { Table } from '@/ui';
import { userC } from '@/lib/TableColumns/Admin/User/userC';
import { getIfEmpty } from '@/lib/helper';
import { useMainContext } from '@/context/MainContext';
import { useAlert } from '@/context/AlertContext';
import { apiList, callDelete } from '@/axios/api';
import Box from '@/utils/Box';
import AdminLayout from '@/layouts/AdminLayout';

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

const User = ({ title }) => {
  const router = useRouter();

  const { setReload } = useMainContext();
  const { showAlert } = useAlert();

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
            setReload(true);

            await callDelete(`${apiList.admin}/?id=${id}`);

            setReload(false);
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
        className='overflow-auto'
        onClose={() => setOpenDoc(false)}
      >
        {docs?.length > 0
          ? docs?.map((doc) => (
              <div
                key={doc.id}
                className='grid grid-cols-2 gap-4 pb-6'
              >
                <figure>
                  <Image
                    className='w-full h-full object-cover'
                    src={IMG_URL + doc}
                    alt='image'
                    width={100}
                    height={100}
                    priority
                  />
                </figure>
              </div>
            ))
          : getIfEmpty()}
      </Modal>

      <Box
        title={title}
        noDivider
      >
        <Table
          api='/admin/user'
          columns={userC}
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
