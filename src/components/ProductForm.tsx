import Input from "./Input";
import type { FormData } from "../types/FormData";

interface ProductFormProps {
  formData: FormData;
  onChange: (field: keyof FormData, value: string) => void;
  onSubmit: () => void;
  isEditing: boolean;
  error: string;
  isFormValid: boolean;
}

const fields = [
  {
    name: "name",
    placeholder: "Product Name",
    type: "text",
  },
  {
    name: "description",
    placeholder: "Description",
    type: "text",
  },
  {
    name: "price",
    placeholder: "Price",
    type: "number",
  },
] as const;

export default function ProductForm({
  formData,
  onChange,
  onSubmit,
  isEditing,
  error,
  isFormValid,
}: ProductFormProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="space-y-4"
    >
      {/* Error Message */}
      {error && <p className="text-red-600 font-medium">{error}</p>}

      {/* Dynamic Inputs */}
      {fields.map((field) => (
        <Input
          key={field.name}
          type={field.type}
          placeholder={field.placeholder}
          value={formData[field.name]}
          onChange={(value) => onChange(field.name, value)}
        />
      ))}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!isFormValid}
        className={`px-4 py-2 rounded text-white
          ${isFormValid ? "bg-blue-600" : "bg-gray-400 cursor-not-allowed"}
        `}
      >
        {isEditing ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}
