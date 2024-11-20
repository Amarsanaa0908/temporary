const Box = ({
  children,
  title,
  subtitle = '',
  widthFit = false,
  rightSubtitle = false,
  noDivider = false,
  noBodyPadding = false,
}) => {
  return (
    <div
      className={[
        'h-fit flex flex-col bg-white rounded-4.5 shadow',
        widthFit ? 'lg:w-fit' : '',
      ].join(' ')}
    >
      <div
        className={[
          'flex flex-wrap gap-2',
          noDivider ? '' : 'border-b mb-4.5',
          title || subtitle ? 'p-4.5' : 'p-3',
          rightSubtitle ? 'justify-between items-center' : 'flex-col',
        ].join(' ')}
      >
        {title && (
          <h3 className='text-xl font-semibold leading-none'>{title}</h3>
        )}

        {subtitle && (
          <p className={rightSubtitle ? '' : 'text-gray-500'}>{subtitle}</p>
        )}
      </div>

      <div className={noBodyPadding ? '' : 'px-4.5 pb-4.5'}>{children}</div>
    </div>
  );
};

export default Box;
