import { useState } from 'react';
import { createUUID } from '@/lib/helper';
import { Modal, PhotoUploader } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const EditWeb = ({ code, banner, open, setIsLoading, setOpen }) => {
  const [uploadFile, setUploadFile] = useState();

  const onClose = () => {
    setUploadFile();
    setOpen(false);
  };

  const saveHandler = () => {
    setIsLoading(true);

    let _banner;

    if (uploadFile) {
      _banner = uploadFile;
    } else {
      _banner = banner;
    }

    const formData = new FormData();

    formData.append('category', code);
    formData.append('img', _banner);

    callPost(`${apiList.admin}/banner/login`, formData).then((res) => {
      if (res?.status) {
        setIsLoading(false);
      }

      onClose();
    });
  };

  return (
    <Modal
      key={createUUID()}
      title='Баннер солих'
      open={open}
      onClose={onClose}
      onOK={saveHandler}
    >
      <PhotoUploader
        initial={banner}
        aspect={3 / 2}
        getUploadedIMG={setUploadFile}
      />
    </Modal>
  );
};

export default EditWeb;
