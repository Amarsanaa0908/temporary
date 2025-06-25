const Box = ({
  children,
  title,
  subtitle = '',
  right,
  widthFit = false,
  noShadow = false,
  noDivider = false,
  noBodyPadding = false,
}) => {
  return (
    <div
      className={[
        'h-fit flex flex-col bg-white rounded-3xl',
        widthFit ? 'lg:w-fit' : '',
        noShadow ? '' : 'shadow-[0_0_24px_0_#0E0E0E1F]',
      ].join(' ')}
    >
      {(title || subtitle || right) && (
        <div
          className={[
            'flex sm:justify-between items-center flex-wrap gap-3 px-4.5 pt-4.5',
            noDivider ? '' : 'border-b pb-4.5',
          ].join(' ')}
        >
          <span className='flex flex-col gap-1'>
            {title && (
              <h3 className='text-xl font-semibold leading-none'>{title}</h3>
            )}

            {subtitle && <p className='text-sm text-gray-500'>{subtitle}</p>}
          </span>

          <span className='mx-auto sm:mx-0'>{right}</span>
        </div>
      )}

      <div className={noBodyPadding ? '' : 'p-4.5'}>{children}</div>
    </div>
  );
};

export default Box;
