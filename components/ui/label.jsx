const Label = ({ For, label }) => {
  return (
    <label htmlFor={For} className="text-sm  text-gray-400">
      {label}
    </label>
  );
};

export default Label;
