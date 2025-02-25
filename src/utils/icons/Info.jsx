const Info = ({ color = '#1C1C1C' }) => {
  return (
    <svg
      width='20'
      height='16'
      viewBox='0 0 22 18'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M18 17H4C2.34315 17 1.00011 15.6568 0.995628 14C0.986612 10.6686 0.966043 7.3373 0.957027 4.00598C0.952543 2.34913 2.2958 1.00598 3.95265 1.00598H18C19.6569 1.00598 21 2.34913 21 4.00598V14C21 15.6568 19.6569 17 18 17Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinejoin='round'
      />
      <path
        d='M5 5H9V9H5V5Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinejoin='round'
      />
      <path
        d='M17 13H5M17 5H14M17 9H14'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export default Info;
