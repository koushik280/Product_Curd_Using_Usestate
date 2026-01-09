interface InputProps {
  type?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export default function Input({
  type = "text",
  placeholder,
  value,
  onChange,
}: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="border p-2 w-full"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
