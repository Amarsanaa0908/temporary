const Textarea = ({
  containerClassName = '',
  className = '',
  placeholder = '',
  value,
  rows = 3,
  type,
  shownCount = false,
  maxLength,
  disabled = false,
  onChange,
}) => {
  return (
    <div
      className={[
        'w-full flex flex-col items-end gap-[2px]',
        containerClassName,
      ].join(' ')}
    >
      <textarea
        className={[
          'w-full',
          className,
          type === 'alert' ? 'alert_input' : '',
        ].join(' ')}
        placeholder={placeholder}
        value={value}
        rows={rows}
        maxLength={maxLength}
        disabled={disabled}
        onChange={onChange}
      />

      {shownCount && (
        <p className='text-gray-400 text-sm'>
          {String(value ?? '').length}/{maxLength}
        </p>
      )}
    </div>
  );
};

export default Textarea;
