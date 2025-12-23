interface SearchFunctionProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  placeholder?: string;
}

export const SearchFunction = ({
  value,
  onChange,
  onSearch,
  placeholder = "جستجو...",
}: SearchFunctionProps) => {
  return (
    <div className="flex gap-2">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border p-2 rounded w-full mb-4"
        onKeyDown={(e) => {
          if (e.key === "Enter") onSearch();
        }}
      />
      <button
        onClick={onSearch}
        className="bg-blue-600 text-white px-4 rounded"
      >
        جستجو
      </button>
    </div>
  );
};
