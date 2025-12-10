export function Button({ children, variant = "default", size = "md", className = "", ...props }) {
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2",
  };

  return (
    <button
      className={`${variants[variant]} ${sizes[size]} rounded-md ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
