import { Search } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative w-full sm:max-w-xs">
      <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-pool" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Найти занятие"
        className="w-full rounded-md border border-line bg-white py-2 pl-10 pr-3 hover:border-pool focus:border-pool focus:outline-none focus:ring-2 focus:ring-pool/30"
      />
    </div>
  )
}
