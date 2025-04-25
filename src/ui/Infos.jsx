import { getIfEmpty } from '@/lib/helper';

export const Infos = ({ children }) => {
  return <ul className='flex flex-col gap-3'>{children}</ul>;
};

export const InfoRow = ({ children }) => {
  return (
    <li className='grid sm:grid-cols-2 gap-[10px] sm:gap-6'>{children}</li>
  );
};

export const InfoCol = ({ children }) => {
  return <span>{children}</span>;
};

export const InfoLabel = ({ label = '', noDot = false }) => {
  return (
    <div className='mx-[10px]'>
      {label}
      {noDot || ':'}
    </div>
  );
};

export const InfoData = ({ data, children }) => {
  return (
    <div className='min-h-6 flex items-center bg-grey rounded-2xl px-[10px] py-1'>
      {children ? children : getIfEmpty(data)}
    </div>
  );
};
