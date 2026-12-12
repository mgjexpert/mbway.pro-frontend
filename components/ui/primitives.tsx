"use client";
import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { Icon } from "./icon";

export function Button({
  children,
  variant = "primary",
  busy = false,
  success = false,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "light" | "ghost";
  busy?: boolean;
  success?: boolean;
}) {
  return (
    <button
      {...props}
      disabled={props.disabled || busy}
      aria-busy={busy}
      className={`btn btn-${variant} ${success ? "is-success" : ""} ${className}`}
    >
      {busy ? (
        <span className="button-spinner" aria-hidden="true" />
      ) : success ? (
        <Icon name="check" size={17} />
      ) : null}
      {children}
    </button>
  );
}
export function Field({
  label,
  icon = "document",
  hint,
  secret = false,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon?: string;
  hint?: string;
  secret?: boolean;
}) {
  const [visible, setVisible] = useState(false),
    [touched, setTouched] = useState(false),
    [issue, setIssue] = useState("");
  function validate(input: HTMLInputElement) {
    const v = input.validity;
    setIssue(
      v.valueMissing
        ? "Preenche este campo."
        : v.typeMismatch
          ? "Indica um email válido."
          : v.tooShort
            ? `Usa pelo menos ${props.minLength} caracteres.`
            : v.tooLong
              ? `Usa no máximo ${props.maxLength} caracteres.`
              : "",
    );
  }
  return (
    <div
      className={`field premium-field ${touched && issue ? "field-invalid" : ""}`}
    >
      <label htmlFor={props.id}>{label}</label>
      <div className="input-shell">
        <Icon name={icon} size={18} />
        <input
          {...props}
          type={secret ? (visible ? "text" : "password") : props.type}
          aria-invalid={touched && !!issue}
          aria-describedby={hint || issue ? `${props.id}-hint` : undefined}
          onBlur={(e) => {
            setTouched(true);
            validate(e.currentTarget);
            props.onBlur?.(e);
          }}
          onChange={(e) => {
            validate(e.currentTarget);
            props.onChange?.(e);
          }}
          onInvalid={(e) => {
            setTouched(true);
            validate(e.currentTarget);
            props.onInvalid?.(e);
          }}
        />
        {secret && (
          <button
            className="password-toggle"
            type="button"
            aria-label={
              visible ? "Ocultar palavra-passe" : "Mostrar palavra-passe"
            }
            aria-pressed={visible}
            onClick={() => setVisible(!visible)}
          >
            <Icon name={visible ? "eye-off" : "eye"} size={18} />
          </button>
        )}
      </div>
      {(hint || (touched && issue)) && (
        <small
          id={`${props.id}-hint`}
          className={touched && issue ? "field-message error" : "field-message"}
        >
          {touched && issue ? issue : hint}
        </small>
      )}
    </div>
  );
}
export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "success" | "warning" | "danger" | "neutral" | "demo";
}) {
  return <span className={`status-badge badge-${tone}`}>{children}</span>;
}
export function Card({
  children,
  className = "",
  title,
  action,
}: {
  children: ReactNode;
  className?: string;
  title?: string;
  action?: ReactNode;
}) {
  return (
    <section className={`premium-card ${className}`}>
      {title && (
        <header className="card-heading">
          <h2>{title}</h2>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
export function EmptyState({
  title,
  children,
  icon = "layers",
}: {
  title: string;
  children: ReactNode;
  icon?: string;
}) {
  return (
    <div className="empty-state">
      <span className="surface-icon">
        <Icon name={icon} />
      </span>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
export function ErrorState({
  children,
  retry,
}: {
  children: ReactNode;
  retry: () => void;
}) {
  return (
    <div className="error-state" role="alert">
      <Icon name="shield" />
      <p>{children}</p>
      <Button variant="light" onClick={retry}>
        Tentar novamente
      </Button>
    </div>
  );
}
export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton ${className}`} aria-hidden="true" />;
}
export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}
export function SegmentedControl({
  values,
  value,
  onChange,
  label,
}: {
  values: string[];
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  return (
    <div className="segmented-control" role="group" aria-label={label}>
      {values.map((v) => (
        <button
          key={v}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
        >
          {v}
        </button>
      ))}
    </div>
  );
}
export function Dialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal();
    if (!open && ref.current?.open) ref.current.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="premium-dialog"
      aria-label={title}
      onCancel={onClose}
      onClose={onClose}
    >
      <header>
        <h2>{title}</h2>
        <button
          className="icon-button"
          onClick={onClose}
          aria-label="Fechar janela"
        >
          <Icon name="close" />
        </button>
      </header>
      {children}
    </dialog>
  );
}
export function Tooltip({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <span className="tooltip-wrap">
      {children}
      <span role="tooltip">{label}</span>
    </span>
  );
}
export function Toast({ children }: { children: ReactNode }) {
  return (
    <div className="premium-toast" role="status">
      <Icon name="check" size={16} />
      {children}
    </div>
  );
}
