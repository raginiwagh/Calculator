export default function Button({ children, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg py-2 text-lg transition-colors ${className}`}
    >
      {children}
    </button>
  );
}
