interface FormFieldProps {
  label: string
  type?: 'text' | 'email' | 'password'
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function FormField({ label, type = 'text', value, onChange, placeholder }: FormFieldProps) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-line bg-white px-3 py-2 hover:border-pool focus:border-pool focus:outline-none focus:ring-2 focus:ring-pool/30"
      />
    </label>
  )
}
