import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type TextFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  icon?: LucideIcon;
  error?: string;
};

// label + input box (optional icon on the left) + error line underneath
export default function TextField({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  autoComplete,
  icon: Icon,
  error,
}: TextFieldProps) {
  return (
    <label className="flex flex-col gap-2">
      <span>{label}</span>
      <div
        className={cn(
          "flex h-12 items-center gap-3 rounded-md border px-4",
          error ? "border-red-500" : "border-neutral-300",
        )}
      >
        {Icon && <Icon className="h-5 w-5 text-neutral-400" />}
        <input
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full bg-transparent outline-none placeholder:text-neutral-400"
        />
      </div>
      {error && <span className="text-sm text-red-500">{error}</span>}
    </label>
  );
}
