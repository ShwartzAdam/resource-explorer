import { useEffect, useRef, useState } from "react";
import "./Select.css";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  values: string[];
  options: SelectOption[];
  placeholder: string;
  onChange: (values: string[]) => void;
  ariaLabel: string;
}

// A styled multi-select dropdown, not a native <select>: the browser controls
// a native select's popup position/appearance itself, which is why it could
// render misaligned with the rest of the filter bar, and a native <select>
// has no clean multi-value UI. This one is plain DOM we position, style, and
// keep open across multiple picks ourselves.
export function Select({ values, options, placeholder, onChange, ariaLabel }: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const selectedLabels = options.filter((option) => values.includes(option.value)).map((option) => option.label);
  const triggerLabel =
    selectedLabels.length === 0
      ? placeholder
      : selectedLabels.length === 1
        ? selectedLabels[0]
        : `${selectedLabels.length} selected`;

  function toggleValue(optionValue: string) {
    onChange(
      values.includes(optionValue) ? values.filter((value) => value !== optionValue) : [...values, optionValue],
    );
  }

  return (
    <div className="select" ref={containerRef}>
      <button
        type="button"
        className="select__trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className={values.length === 0 ? "select__trigger-label--placeholder" : undefined}>
          {triggerLabel}
        </span>
        <svg className="select__chevron" width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div className="select__panel">
          <ul role="listbox" aria-multiselectable="true" aria-label={ariaLabel}>
            {options.map((option) => {
              const checked = values.includes(option.value);
              return (
                <li key={option.value} role="option" aria-selected={checked}>
                  <button
                    type="button"
                    className={`select__option${checked ? " select__option--active" : ""}`}
                    onClick={() => toggleValue(option.value)}
                  >
                    <span className={`select__checkbox${checked ? " select__checkbox--checked" : ""}`} aria-hidden="true">
                      {checked && (
                        <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                          <path
                            d="M1 3.5 3.2 5.7 8 1"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                    {option.label}
                  </button>
                </li>
              );
            })}
          </ul>
          {values.length > 0 && (
            <button type="button" className="select__clear" onClick={() => onChange([])}>
              Clear
            </button>
          )}
        </div>
      )}
    </div>
  );
}
