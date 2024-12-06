import { destroyTokens } from '@/lib/auth';
import { Photo } from '@/ui';

const FileCheck = () => {
  return (
    <div className='w-96 flex flex-col justify-center items-center bg-white border-2 rounded-4.5 p-4.5'>
      <Photo
        className='w-14'
        image='/images/clapping_hands.svg'
        noIMG_URL
      />

      <b className='text-lg font-medium mt-4.5 mb-2'>
        Бүртгэл амжилттай үүслээ
      </b>

      <p className='text-gray-500 text-sm text-center mb-4.5'>
        Таны бүртгэл 24 цагийн дотор баталгаажиж манайхаас холбогдох болно. Та
        түр хүлээгээд дахин нэвтэрнэ үү.
      </p>

      <button onClick={() => destroyTokens()}>Ойлголоо</button>
    </div>
  );
};

export default FileCheck;
