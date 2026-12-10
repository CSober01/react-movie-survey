function FormField({ label, id, type, placeholder, required = false }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-slate-800"
      >
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>

      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-slate-800 outline-none placeholder:text-slate-500 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/40"
      />
    </div>
  );
}

export default FormField;

