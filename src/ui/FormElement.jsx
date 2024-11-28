const FormElement = ({
  children,
  label = '',
  message,
  rounded = false,
  hideAsterisk = false,
  shownInputAsterrisk = false,
}) => {
  return (
    <div className='h-full flex flex-col justify-end'>
      <div className='w-full flex flex-col'>
        <span className='flex gap-[2px]'>
          {label && (
            <p className={['text-sm', rounded ? 'pl-2' : ''].join(' ')}>
              {label}
            </p>
          )}

          {hideAsterisk || (
            <span className='text-red-500 leading-snug mr-[2px]'>*</span>
          )}
        </span>

        <span className='flex gap-1'>
          {shownInputAsterrisk && (
            <span className='text-red-500 mr-[2px]'>*</span>
          )}

          {children}
        </span>
      </div>

      {message && (
        <p
          className={[
            'text-red-500 text-sm',
            shownInputAsterrisk ? 'ml-4' : '',
          ].join(' ')}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default FormElement;
