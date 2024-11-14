const RadioButton = ({
  id = '',
  name = '',
  label = '',
  value,
  defaultChecked = false,
  onChange,
}) => {
  return (
    <label
      htmlFor={id}
      className='cursor-pointer'
    >
      <span className='flex items-center gap-1'>
        <input
          className='h-auto'
          id={id}
          name={name}
          type='radio'
          value={value}
          defaultChecked={defaultChecked}
          onChange={onChange}
        />
        {label}
      </span>
    </label>
  );
};

export default RadioButton;
