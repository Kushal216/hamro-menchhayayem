export default function AdminSelect({
  label,
  value,
  onChange,
  required = false,
  disabled = false,
  children,
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-text-primary">
      <span>{label}</span>
      <select
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className="min-h-11 w-full rounded-lg border border-border-subtle bg-app-bg px-3 py-2.5 text-sm text-text-primary shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        {children}
      </select>
    </label>
  );
}
