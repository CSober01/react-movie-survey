
function FormField({
  label,
  id,
  type,
  placeholder,
  required = false,
  error,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-slate-800"
      >
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-12 w-full rounded-lg border bg-white px-4 text-slate-800 outline-none placeholder:text-slate-500 focus-visible:ring-2 ${error
            ? "border-red-500 focus-visible:ring-red-500/40"
            : "border-slate-300 focus-visible:border-blue-600 focus-visible:ring-blue-600/40"
          }`}
      />

      {error && (
        <p
          id={`${id}-error`}
          className="mt-1 text-sm text-red-500"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
