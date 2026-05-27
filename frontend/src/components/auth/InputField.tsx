import { forwardRef, InputHTMLAttributes, useState } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  showPasswordToggle?: boolean;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(function InputField(
  { label, showPasswordToggle, type = 'text', id, ...rest },
  ref
) {
  const inputId = id || `field-${label.replace(/\s+/g, '-').toLowerCase()}`;
  const [reveal, setReveal] = useState(false);
  const effectiveType = showPasswordToggle && reveal ? 'text' : type;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-xs font-semibold text-slate-700">
        {label}
      </label>
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          type={effectiveType}
          {...rest}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand-300 focus:bg-white focus:ring-2 focus:ring-brand-100"
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setReveal((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:text-slate-600"
            aria-label={reveal ? 'Hide password' : 'Show password'}
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none">
              {reveal ? (
                <>
                  <path
                    d="M3 3l14 14M8.5 8.5a2 2 0 002.83 2.83M6.7 6.7C5 7.8 3.5 9.7 3 10c.5.5 3.5 5 7 5 1.2 0 2.4-.6 3.3-1.3M10 5c3.5 0 6.5 4.5 7 5-.2.3-1 1.4-2.2 2.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <path
                    d="M1 10s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                </>
              )}
            </svg>
          </button>
        )}
      </div>
    </div>
  );
});

export default InputField;
