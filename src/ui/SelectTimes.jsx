import { Select } from '.';

const generateOptionItem = (time) => ({
  label: time ?? 'Хоосон',
  value: time ?? '',
});

const generateOptions = () => {
  const hours = Array.from({ length: 24 }, (_, idx) =>
    idx.toString().padStart(2, '0')
  );

  return [
    generateOptionItem(),
    ...hours.flatMap((hour) =>
      ['00', '30'].map((min) => generateOptionItem(`${hour}:${min}`))
    ),
    generateOptionItem('23:59'),
  ];
};

const SelectTimes = ({ placeholder, value, rounded, onChange }) => (
  <Select
    options={generateOptions()}
    placeholder={placeholder}
    value={value}
    rounded={rounded}
    onChange={onChange}
  />
);

export default SelectTimes;
