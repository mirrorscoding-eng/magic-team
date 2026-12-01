"use client";
import { useState } from "react";
import { cleanDigits, cleanNumber, cleanPhone } from "@/lib/digits";

/** Attributes that ask phones for an English numeric keypad and keep text left-to-right. */
const latinProps = { dir: "ltr", lang: "en", autoComplete: "off", autoCorrect: "off", spellCheck: false } as const;

/**
 * A number field that accepts digits from any keyboard: Arabic digits turn into English
 * ones as they are typed, and anything that isn't a digit (or one decimal point) is dropped.
 * The field can be emptied while typing; an empty field counts as 0.
 */
export function NumberInput({ value, onChange, className, decimal = true }: { value: number; onChange: (v: number) => void; className?: string; decimal?: boolean }) {
  const num = Number.isFinite(value) ? value : 0;
  const [draft, setDraft] = useState(String(num));
  // Follow changes made from outside (undo, another field) without fighting what is being typed.
  const shown = (Number(draft) || 0) === num ? draft : String(num);

  return (
    <input
      type="text"
      inputMode={decimal ? "decimal" : "numeric"}
      {...latinProps}
      className={className}
      value={shown}
      onFocus={(e) => e.currentTarget.select()}
      onChange={(e) => {
        const v = cleanNumber(e.target.value, decimal);
        setDraft(v);
        onChange(Number(v) || 0);
      }}
      onBlur={() => setDraft(String(num))}
    />
  );
}

/** A phone (or digits-only) text field that turns Arabic digits into English ones. */
export function PhoneInput({ value, onChange, className, digitsOnly, placeholder }: { value: string; onChange: (v: string) => void; className?: string; digitsOnly?: boolean; placeholder?: string }) {
  return (
    <input
      type="tel"
      inputMode="tel"
      {...latinProps}
      className={className}
      value={value ?? ""}
      placeholder={placeholder}
      onChange={(e) => onChange(digitsOnly ? cleanDigits(e.target.value) : cleanPhone(e.target.value))}
    />
  );
}
