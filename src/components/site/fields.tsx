import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Form fields of the design system (PD-10: one component per job).
 * Every form on the site uses these. Never add a raw <input>, <select> or <textarea> elsewhere:
 * add the missing field here first, with a `.ds-*` style in src/styles.css and a row in
 * docs/design-system.md.
 */
type FieldShellProps = { id: string; label: string; hint?: string | undefined; children: React.ReactNode };

function FieldShell({ id, label, hint, children }: FieldShellProps) {
  return (
    <div className="ds-field">
      <label className="ds-field-label" htmlFor={id}>
        {label}
      </label>
      {children}
      {hint ? <span className="ds-field-hint">{hint}</span> : null}
    </div>
  );
}

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  label: string;
  hint?: string | undefined;
  /** Text-like inputs only. Dates, times, numbers and choices get their own field. */
  type?: "text" | "email" | "tel" | "url";
}

export function TextField({ id, label, hint, className, type = "text", ...props }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint}>
      <input id={id} name={id} type={type} className={cn("ds-input", className)} {...props} />
    </FieldShell>
  );
}

export interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  hint?: string | undefined;
}

export function TextAreaField({ id, label, hint, className, ...props }: TextAreaFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint}>
      <textarea id={id} name={id} className={cn("ds-input", className)} {...props} />
    </FieldShell>
  );
}
