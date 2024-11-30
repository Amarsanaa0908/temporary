const ChevronArrow = ({
  styles = 'stroke-[#1C1C1C]',
  rotate = 'right',
  size = 20,
}) => {
  const getRotate = () => {
    switch (rotate) {
      case 'down':
        return 'rotate-90';
      case 'top':
        return '-rotate-90';
      case 'left':
        return 'rotate-180';
      default:
        return '';
    }
  };

  return (
    <svg
      className={[getRotate(), styles].join(' ')}
      width={size}
      height={size}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <g id='Icon'>
        <path
          id='Vector'
          d='M7.5 15L12.5 10L7.5 5'
          strokeWidth='1.5'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
    </svg>
  );
};

export default ChevronArrow;
