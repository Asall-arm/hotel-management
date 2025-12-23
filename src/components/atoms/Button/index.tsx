interface ButtonProps {
  label: string;
  disabled?: boolean;
  type?: "button" | "submit";
  variant?: "primary" | "secondary";
  onClick?: () => void;
}

export const Button = ({ label, disabled, onClick, type = "button", variant = "primary" }: ButtonProps) => {
  const baseStyles = "px-5 py-2.5 rounded-lg font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
};