'use client';

const Input = ({
  label,
  value,
  setValue,
  placeholder = 'Enter the value',
  type = 'text',
  required,
  disabled = false,
}) => {
  const input = (
    <input
      required={required}
      type={type}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      disabled={disabled}
      placeholder={placeholder}
      className="min-h-11 w-full rounded-lg border border-border-subtle bg-app-bg px-3 py-2.5 text-sm text-text-primary placeholder:text-text-meta shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent disabled:cursor-not-allowed disabled:bg-sidebar-bg disabled:opacity-70"
    />
  );

  return (
    <div className="w-full">
      {label ? (
        <label className="grid gap-2 text-sm font-medium text-text-primary">
          <span>{label}</span>
          {input}
        </label>
      ) : (
        input
      )}
    </div>
  );
};

export default Input;
