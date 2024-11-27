import { PhotoUploader, Modal } from '@/ui';

const EditWeb = ({ code, banner, open, setIsLoading, setOpen }) => {
  return (
    <Modal
      title='Баннер солих'
      open={open}
      onClose={() => setOpen(false)}
      onOK={() => setOpen()}
    >
      <PhotoUploader flie={banner} />
    </Modal>
  );
};

export default EditWeb;
