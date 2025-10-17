export function Input({ label, type, placeholder, error, ...props }) {
  return (
    <div className="flex flex-col">
      <label htmlFor="">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 rounded p-2 outline-none"
        {...props}
      />
      {error && (
        <p className="text-red-500 text-sm font-medium">{error.message}</p>
      )}
    </div>
  );
}
