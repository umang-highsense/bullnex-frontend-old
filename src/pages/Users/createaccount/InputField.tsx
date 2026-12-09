type InputFieldProps = {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  disabled?:boolean
};

const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  disabled = false,
}) => (
  <div className="flex flex-col">
    <label className="text-xs text-black dark:text-gray-200 mb-1">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onWheel={(e) => e.currentTarget.blur()}
      className="w-full px-2 py-1 text-xs text-black dark:text-gray-200 bg-gradient-panel border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance]:textfield"
      placeholder={placeholder}
      disabled={disabled}
    />
  </div>
);

export default InputField;
