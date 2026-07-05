export default function Button({ children, variant = 'primary', className = '', ...props }: any) {
  const baseStyle = "px-4 py-2 rounded font-medium transition-colors duration-200 ease-in-out";
  const variants = {
    primary: "bg-primary text-offwhite hover:bg-primary/90",
    secondary: "bg-secondary text-offwhite hover:bg-secondary/90",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-offwhite",
  };
  return (
    <button className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`} {...props}>
      {children}
    </button>
  );
}
