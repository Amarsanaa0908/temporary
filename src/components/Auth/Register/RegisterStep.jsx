import { useState } from 'react';
import Link from 'next/link';
import { RiSmartphoneLine, RiLockPasswordLine } from 'react-icons/ri';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { onlyNumberRegex, passwordRegex } from '@/lib/regex';
import {
  Checkbox,
  FormElement,
  InputPassword,
  InputPrefix,
  Modal,
  Notification,
} from '@/ui';
import { apiList, callPost } from '@/axios/api';
import TermsContent from '../../TermsPrivacy/TermsContent';

const schema = Yup.object({
  phone_number: Yup.string()
    .required('Утасны дугаараа оруулна уу')
    .matches(onlyNumberRegex(8).regex, onlyNumberRegex(8).msg),
  password: Yup.string()
    .required('Нууц үгээ оруулна уу')
    .min(6, 'Хамгийн багадаа 6 тэмдэгт байх ёстой')
    .matches(passwordRegex.regex, passwordRegex.msg),
  rePassword: Yup.string()
    .required('Нууц үгээ давтан оруулна уу')
    .oneOf([Yup.ref('password')], 'Нууц үг таарахгүй байна'),
});

const RegisterStep = ({ setUserID, setPhone, changeStep }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [openTerms, setOpenTerms] = useState(false);
  const [termsPer, setTermsPer] = useState(0);

  const {
    formState: { errors },
    register,
    getValues,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const termsOnCheckHandler = () => {
    if (!agreeTerms) {
      setOpenTerms(true);
    } else {
      setAgreeTerms(false);
    }
  };

  const allowTerms = () => {
    setOpenTerms(false);
    setAgreeTerms(true);
  };

  const registerHandler = () => {
    if (agreeTerms) {
      setIsLoading(true);

      callPost(`${apiList.auth}`, {
        phoneNumber: getValues('phone_number'),
        password: btoa(getValues('password')),
        passwordMatch: btoa(getValues('rePassword')),
      }).then((res) => {
        if (res.status) {
          setUserID(res.data.id);
          setPhone(getValues('phone_number'));
          changeStep(2);
        }

        setIsLoading(false);
      });
    } else {
      Notification.warning({ desc: 'Үйлчилгээний нөхцөлтэй танилцана уу!' });
    }
  };

  return (
    <>
      <Modal
        width={800}
        title='Үйлчилгээний нөхцөл'
        open={openTerms}
        onClose={() => setOpenTerms(false)}
      >
        <TermsContent setTermsPer={setTermsPer} />

        <button
          className='w-full mt-4'
          disabled={termsPer < 99.9}
          onClick={allowTerms}
        >
          Зөвшөөрч байна
        </button>
      </Modal>

      <form
        className='flex flex-col gap-2'
        onSubmit={handleSubmit(registerHandler)}
      >
        <FormElement
          label='Утасны дугаар'
          message={errors.phone_number?.message}
          rounded
        >
          <InputPrefix
            id='phone_number'
            before={<RiSmartphoneLine color='gray' />}
            alert={errors.phone_number}
            rounded
            register={register}
          />
        </FormElement>

        <FormElement
          label='Нууц үг'
          message={errors.password?.message}
          rounded
        >
          <InputPassword
            id='password'
            before={<RiLockPasswordLine color='gray' />}
            alert={errors.password}
            rounded
            register={register}
          />
        </FormElement>

        <FormElement
          label='Нууц үг давтах'
          message={errors.rePassword?.message}
          rounded
        >
          <InputPassword
            id='rePassword'
            before={<RiLockPasswordLine color='gray' />}
            alert={errors.rePassword}
            rounded
            register={register}
          />
        </FormElement>

        <Checkbox
          checked={agreeTerms}
          onChange={termsOnCheckHandler}
        >
          {`Үйлчилгээний нөхцөл${agreeTerms ? ' зөвшөөрсөн' : 'тэй танилцах'}`}
        </Checkbox>

        <button
          className='w-full rounded-full mt-4.5 mb-2'
          type='submit'
          disabled={isLoading}
        >
          {isLoading ? <span className='load_spinner w-4' /> : 'Бүртгүүлэх'}
        </button>

        <div className='flex justify-center gap-1 text-sm'>
          Бүртгэлтэй юу?
          <Link
            className='flex items-center text-primary hover:opacity-60'
            href='/login'
            replace
          >
            Нэвтрэх
          </Link>
        </div>
      </form>
    </>
  );
};

export default RegisterStep;
