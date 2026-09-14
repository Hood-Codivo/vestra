import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface DropdownProps {
  value: string;
  options: string[];
  placeholder?: string;
  onChange: (value: string) => void;
}

export function Dropdown({ value, options, placeholder = "Select an option", onChange }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-xl border border-black/10 bg-white px-4 py-3.5 text-left text-landing-ink transition-colors duration-200 hover:border-black/20 focus:border-landing-gold focus:outline-none focus:ring-2 focus:ring-landing-gold/20"
      >
        <span className={value ? "text-landing-ink" : "text-black/40"}>{value || placeholder}</span>
        <ChevronDown
          aria-hidden="true"
          size={18}
          className={`shrink-0 text-black/40 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-60 overflow-y-auto rounded-xl border border-black/10 bg-white py-1.5 shadow-xl">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className={`block w-full px-4 py-2.5 text-left text-sm transition-colors duration-200 hover:bg-landing-gold/10 ${
                option === value ? "font-medium text-landing-gold" : "text-landing-ink"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
