import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { onlyNumberRegex } from '@/lib/regex';
import { FormElement, Modal } from '@/ui';
import { apiList, callPost } from '@/axios/api';

const schema = Yup.object({
  name: Yup.string().required('Салбарын нэрээ оруулна уу'),
  phoneNumber: Yup.string()
    .required('Утасны дугаараа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
});

const CreateBranch = ({ open, setIsLoading, setOpen }) => {
  const {
    formState: { errors },
    register,
    getValues,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onClose = () => {
    reset();
    setOpen(false);
  };

  const saveOnSubmit = () => {
    setIsLoading(true);

    callPost(`${apiList.branch}/`, getValues()).then((res) => {
      if (res?.status) {
        if (res.data?.isNew) {
          Modal.confirm({
            width: 520,
            content:
              'Таны бүртгүүлсэн дугаарт салбарын эрхээр нэвтрэх хандах эрхийн мэдээллийг илгээлээ. Илгээсэн хандах эрхийн мэдээллээр системд нэвтэрснээр салбараар бүртгэгдэх болно.',
            hideNoButton: true,
            yesOnClick: (id) => {
              Modal.hide(id);
              onClose();
            },
          });
        } else {
          Modal.confirm({
            content:
              'Таны хүсэлтийг салбар байгууллага зөвшөөрснөөр салбараар бүртгэгдэх болно.',
            hideNoButton: true,
            yesOnClick: (id) => {
              Modal.hide(id);
              onClose();
            },
          });
        }
      }

      setIsLoading(false);
    });
  };

  return (
    <Modal
      title='Салбар нэмэх'
      open={open}
      enableForm
      onOK={handleSubmit(saveOnSubmit)}
      onCancel={onClose}
      onClose={onClose}
    >
      <FormElement
        label='Салбарын нэр'
        message={errors.name?.message}
      >
        <input
          className={['w-full', errors.name ? 'alert_input' : ''].join(' ')}
          {...register('name')}
        />
      </FormElement>

      <FormElement
        label='Утасны дугаар'
        message={errors.phoneNumber?.message}
      >
        <input
          className={[
            'no_arrow w-full',
            errors.phoneNumber ? 'alert_input' : '',
          ].join(' ')}
          type='number'
          maxLength={8}
          {...register('phoneNumber')}
        />
      </FormElement>
    </Modal>
  );
};

export default CreateBranch;
