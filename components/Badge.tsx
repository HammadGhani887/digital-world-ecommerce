export default function Badge({ children, status = 'default', className = '' }: any) {
  const styles = {
    default: "bg-gray-200 text-gray-800",
    success: "bg-green/10 text-green",
    warning: "bg-yellow/10 text-yellow-700",
    error: "bg-red/10 text-red",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]} ${className}`}>
      {children}
    </span>
  );
}
