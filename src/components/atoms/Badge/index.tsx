interface BadgeProps {
  label: string;
  variant?: "success" | "danger" | "warning";
}

export const Badge = ({ label, variant = "success" }: BadgeProps) => {
  const variants = {
    success: "bg-emerald-100 text-emerald-700 border-emerald-200",
    danger: "bg-rose-100 text-rose-700 border-rose-200",
    warning: "bg-amber-100 text-amber-700 border-amber-200",
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]}`}>
      {label}
    </span>
  );
};