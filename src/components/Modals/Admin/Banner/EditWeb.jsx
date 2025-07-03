import { useState } from 'react';
import { Modal, PhotoUploader } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const EditWeb = ({ code, banner, open, isLoading, setIsLoading, setOpen }) => {
  const [uploadFile, setUploadFile] = useState();

  const onClose = () => {
    setUploadFile();
    setOpen(false);
  };

  const saveHandler = () => {
    setIsLoading(true);

    let _banner = banner;

    if (uploadFile) {
      _banner = uploadFile;
    }

    const formData = new FormData();

    formData.append('category', code);
    formData.append('img', _banner);

    callPost(`${apiList.admin}/banner/login`, formData).then((res) => {
      if (res?.status) {
        onClose();
      }

      setIsLoading(false);
    });
  };

  return (
    <Modal
      title='Баннер солих'
      open={open}
      isLoading={isLoading}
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
