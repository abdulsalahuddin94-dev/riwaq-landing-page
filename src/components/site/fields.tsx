import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Form fields of the design system (PD-10: one component per job).
 * Every form on the site uses these. Never add a raw <input>, <select> or <textarea> elsewhere:
 * add the missing field here first, with a `.ds-*` style in src/styles.css and a row in
 * docs/design-system.md.
 */
type FieldShellProps = {
  id: string;
  label: string;
  hint?: string | undefined;
  error?: string | undefined;
  children: React.ReactNode;
};

/** Inline error text replaces the browser's own bubbles, so the message is in the page's language. */
function FieldShell({ id, label, hint, error, children }: FieldShellProps) {
  return (
    <div className="ds-field" data-invalid={error ? "" : undefined}>
      <label className="ds-field-label" htmlFor={id}>
        {label}
      </label>
      {children}
      {error ? (
        <span className="ds-field-error" id={`${id}-error`} role="alert">
          {error}
        </span>
      ) : hint ? (
        <span className="ds-field-hint">{hint}</span>
      ) : null}
    </div>
  );
}

const errorProps = (id: string, error?: string) =>
  error ? { "aria-invalid": true as const, "aria-describedby": `${id}-error` } : {};

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  id: string;
  label: string;
  hint?: string | undefined;
  error?: string | undefined;
  /** Text-like inputs only. Dates, times, numbers and choices get their own field. */
  type?: "text" | "email" | "tel" | "url";
}

export function TextField({ id, label, hint, error, className, type = "text", ...props }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <input id={id} name={id} type={type} className={cn("ds-input", className)} {...errorProps(id, error)} {...props} />
    </FieldShell>
  );
}

export interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  hint?: string | undefined;
  error?: string | undefined;
}

export function TextAreaField({ id, label, hint, error, className, ...props }: TextAreaFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error}>
      <textarea id={id} name={id} className={cn("ds-input", className)} {...errorProps(id, error)} {...props} />
    </FieldShell>
  );
}
