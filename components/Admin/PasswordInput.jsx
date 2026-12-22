'use client';

import { useState } from 'react';
import { IoEyeOutline, IoEyeOffOutline } from 'react-icons/io5';

const PasswordInput = ({
  id,
  password,
  setPassword,
  autoComplete = 'current-password',
  required = false,
  disabled = false,
  className = '',
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative w-full">
      <input
        id={id}
        name="password"
        type={showPassword ? 'text' : 'password'}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="पासवर्ड"
        autoComplete={autoComplete}
        required={required}
        disabled={disabled}
        className={`min-h-12 w-full rounded-lg border border-border-subtle bg-app-bg py-3 pl-3 pr-12 text-sm text-text-primary placeholder:text-text-meta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      />

      <button
        type="button"
        aria-label={showPassword ? 'पासवर्ड लुकाउनुहोस्' : 'पासवर्ड देखाउनुहोस्'}
        aria-pressed={showPassword}
        disabled={disabled}
        onClick={() => setShowPassword((prev) => !prev)}
        className="absolute right-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-text-meta transition-colors hover:bg-sidebar-bg hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent disabled:cursor-not-allowed"
      >
        {showPassword ? (
          <IoEyeOffOutline size={18} />
        ) : (
          <IoEyeOutline size={18} />
        )}
      </button>
    </div>
  );
};

export default PasswordInput;
