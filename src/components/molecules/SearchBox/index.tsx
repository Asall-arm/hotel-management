export const SearchBox = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) => {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="جستجو بر اساس ظرفیت..."
      className="border p-2 rounded w-full"
    />
  );
};
