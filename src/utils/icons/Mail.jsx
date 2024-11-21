const Mail = ({ size = 24, color = '#1C1C1C' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 25 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M19.45 4.8H5.05C4.05589 4.8 3.25 5.60589 3.25 6.6V17.4C3.25 18.3941 4.05589 19.2 5.05 19.2H19.45C20.4441 19.2 21.25 18.3941 21.25 17.4V6.6C21.25 5.60589 20.4441 4.8 19.45 4.8Z'
        stroke={color}
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M21.25 7.5L13.177 12.63C12.8991 12.8041 12.5779 12.8964 12.25 12.8964C11.9221 12.8964 11.6009 12.8041 11.323 12.63L3.25 7.5'
        stroke={color}
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export default Mail;
