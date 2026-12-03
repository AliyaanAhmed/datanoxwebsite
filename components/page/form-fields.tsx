"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { FALLBACK_EMAIL } from "@/lib/leads";

/**
 * Shared form controls.
 *
 * One definition of a label, an input and a select, used by the contact form
 * and by the white paper gate so the two cannot drift apart visually or in
 * their accessibility behaviour.
 */

const controlClass =
  "rounded-md border border-rule-strong bg-white px-4 py-3 text-[0.9375rem] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-o-400 focus:ring-2 focus:ring-o-200 disabled:opacity-60";

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="text-[0.8125rem] font-medium text-ink-2">
      {children}
      {required ? (
        <span className="ml-1 text-o-700" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="ml-1.5 text-muted">optional</span>
      )}
    </label>
  );
}

export function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
  disabled,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  disabled?: boolean;
}) {
  return (
    <p className="flex flex-col gap-2">
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        disabled={disabled}
        className={controlClass}
      />
    </p>
  );
}

export function Select({
  label,
  name,
  options,
  required = false,
  disabled,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  disabled?: boolean;
}) {
  const generatedId = useId();
  const triggerId = `${generatedId}-trigger`;
  const nativeId = `${generatedId}-native`;
  const listboxId = `${generatedId}-listbox`;
  const errorId = `${generatedId}-error`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [invalid, setInvalid] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  function choose(option: string) {
    setValue(option);
    setInvalid(false);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function openOptions() {
    const bounds = triggerRef.current?.getBoundingClientRect();
    if (bounds) {
      const spaceBelow = window.innerHeight - bounds.bottom;
      const spaceAbove = bounds.top;
      const neededHeight = Math.min(240, options.length * 44 + 8);
      setOpenUpward(spaceBelow < neededHeight && spaceAbove > spaceBelow);
    }
    setOpen(true);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setActiveIndex(Math.max(0, options.indexOf(value)));
        openOptions();
      } else {
        setActiveIndex((index) =>
          event.key === "ArrowDown"
            ? (index + 1) % options.length
            : (index - 1 + options.length) % options.length,
        );
      }
    } else if (event.key === "Home" && open) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && open) {
      event.preventDefault();
      setActiveIndex(options.length - 1);
    } else if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      if (options[activeIndex]) choose(options[activeIndex]);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  }

  return (
    <p className="flex flex-col gap-2">
      <Label htmlFor={triggerId} required={required}>
        {label}
      </Label>
      <span ref={rootRef} className="relative block">
        <select
          id={nativeId}
          name={name}
          required={required}
          value={value}
          disabled={disabled}
          aria-hidden="true"
          tabIndex={-1}
          className="pointer-events-none absolute h-px w-px opacity-0"
          onInvalid={(event) => {
            event.preventDefault();
            setInvalid(true);
            triggerRef.current?.focus();
          }}
          onChange={(event) => setValue(event.currentTarget.value)}
        >
          {/* Not disabled. A select whose selected option is disabled is
              omitted from FormData entirely, which silently dropped the
              optional Role field from every submission. Required selects are
              still blocked from submitting an empty value by the browser. */}
          <option value="">Choose one</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={open ? `${listboxId}-option-${activeIndex}` : undefined}
          aria-required={required || undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? errorId : undefined}
          disabled={disabled}
          onClick={() => {
            if (!disabled) {
              if (open) {
                setOpen(false);
              } else {
                setActiveIndex(Math.max(0, options.indexOf(value)));
                openOptions();
              }
            }
          }}
          onKeyDown={onKeyDown}
          className={`${controlClass} flex w-full items-center justify-between gap-3 text-left disabled:cursor-not-allowed ${invalid ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
        >
          <span className={value ? "" : "text-muted/70"}>{value || "Choose one"}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className={`h-4 w-4 shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path
              d="m5 7.5 5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        {open ? (
          <div
            id={listboxId}
            role="listbox"
            aria-label={label}
            className={`absolute left-0 z-40 max-h-60 w-full overflow-y-auto rounded-md border border-rule-strong bg-white p-1 shadow-[var(--shadow-lift)] ${openUpward ? "bottom-full mb-1.5" : "top-full mt-1.5"}`}
          >
            {options.map((option, index) => (
              <div
                id={`${listboxId}-option-${index}`}
                key={option}
                role="option"
                aria-selected={value === option}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(option)}
                className={`cursor-pointer rounded px-3 py-2.5 text-[0.9375rem] text-ink ${index === activeIndex ? "bg-o-50" : ""} ${value === option ? "font-medium text-o-700" : ""}`}
              >
                {option}
              </div>
            ))}
          </div>
        ) : null}
      </span>
      {invalid ? (
        <span id={errorId} role="alert" className="text-[0.8125rem] text-red-700">
          Choose an option to continue.
        </span>
      ) : null}
    </p>
  );
}

export function TextArea({
  label,
  name,
  required = false,
  rows = 5,
  placeholder,
  disabled,
}: {
  label: string;
  name: string;
  required?: boolean;
  rows?: number;
  placeholder?: string;
  disabled?: boolean;
}) {
  return (
    <p className="flex flex-col gap-2">
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <textarea
        id={name}
        name={name}
        required={required}
        rows={rows}
        placeholder={placeholder}
        disabled={disabled}
        className={`${controlClass} leading-relaxed`}
      />
    </p>
  );
}

/**
 * A honeypot rather than a challenge.
 *
 * Nothing is asked of a real person, nothing depends on a third party script,
 * and nobody is asked to identify a bus.
 */
export function Honeypot() {
  return (
    <p className="absolute left-[-9999px]" aria-hidden="true">
      <label htmlFor="company-website">Leave this field empty</label>
      <input
        id="company-website"
        name="company-website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
      />
    </p>
  );
}

export function SubmitButton({
  children,
  pending,
  pendingLabel = "Sending",
  full = false,
}: {
  children: ReactNode;
  pending: boolean;
  pendingLabel?: string;
  full?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-pill bg-gradient-to-br from-o-500 to-o-600 px-7 py-3.5 font-sans text-[0.9375rem] font-medium leading-none text-white shadow-[var(--shadow-glow)] disabled:cursor-wait disabled:opacity-80 ${
        full ? "w-full" : ""
      }`}
    >
      {pending ? (
        <>
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white"
          />
          {pendingLabel}
        </>
      ) : (
        children
      )}
    </button>
  );
}

/**
 * The alternative channel, offered when a submission fails.
 *
 * Datanox publishes no contact address anywhere today, so until one is
 * confirmed this renders an honest sentence rather than a mailto link to an
 * address nobody has checked. Filling in site.unconfirmed.contactEmail turns
 * every one of these into a working link in one commit.
 */
export function FailureNote({ verb }: { verb: string }) {
  return (
    <p
      role="alert"
      className="rounded-md bg-o-50 px-5 py-4 text-[0.875rem] leading-relaxed text-ink-2 ring-1 ring-o-200"
    >
      That did not send, and nothing was lost on your side.{" "}
      {FALLBACK_EMAIL ? (
        <>
          Try again, or {verb}{" "}
          <a
            href={`mailto:${FALLBACK_EMAIL}`}
            className="text-o-700 underline underline-offset-4"
          >
            {FALLBACK_EMAIL}
          </a>
          , which reaches the same people.
        </>
      ) : (
        <>
          Please try again in a moment. If it keeps failing, the fault is in
          the connection between this page and our systems rather than in
          anything you have entered.
        </>
      )}
    </p>
  );
}
