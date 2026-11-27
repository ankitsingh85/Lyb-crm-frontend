"use client";

import {
  Building2, ChevronDown, CircleAlert, CircleCheck, Eye, EyeOff, KeyRound,
  LockKeyhole, Mail, UserRound, type LucideIcon,
} from "./icons";
import Link from "next/link";
import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { Modal } from "./modal";
import { CountryFlag } from "./country-flag";

export type AuthMode = "signup" | "login";
type Notice = { type: "error" | "success"; text: string };
type FieldIssue = { field: HTMLInputElement | null; text: string };
type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; icon: LucideIcon };

const countries = [
  { iso: "IN", name: "India", dialCode: "+91" },
  { iso: "AU", name: "Australia", dialCode: "+61" },
  { iso: "BR", name: "Brazil", dialCode: "+55" },
  { iso: "CA", name: "Canada", dialCode: "+1" },
  { iso: "FR", name: "France", dialCode: "+33" },
  { iso: "DE", name: "Germany", dialCode: "+49" },
  { iso: "ID", name: "Indonesia", dialCode: "+62" },
  { iso: "JP", name: "Japan", dialCode: "+81" },
  { iso: "NG", name: "Nigeria", dialCode: "+234" },
  { iso: "PK", name: "Pakistan", dialCode: "+92" },
  { iso: "SG", name: "Singapore", dialCode: "+65" },
  { iso: "ZA", name: "South Africa", dialCode: "+27" },
  { iso: "AE", name: "United Arab Emirates", dialCode: "+971" },
  { iso: "GB", name: "United Kingdom", dialCode: "+44" },
  { iso: "US", name: "United States", dialCode: "+1" },
];

function getCountry(iso?: string) {
  return countries.find((country) => country.iso === iso) ?? countries[0];
}

function Field({ label, icon: Icon, ...props }: FieldProps) {
  return (
    <div className="field">
      <Icon className="field-icon" aria-hidden="true" />
      <input aria-label={label} placeholder={label} {...props} />
    </div>
  );
}

function PasswordField({ id, minimum }: { id: string; minimum?: number }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="field field--password">
      <LockKeyhole className="field-icon" aria-hidden="true" />
      <input id={id} type={visible ? "text" : "password"} aria-label="Password" placeholder="Password" minLength={minimum} maxLength={128} required title={minimum ? `Use at least ${minimum} characters` : undefined} />
      <button type="button" className="field-toggle" onClick={() => setVisible((current) => !current)} aria-label={visible ? "Hide password" : "Show password"} aria-controls={id}>
        {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
      </button>
    </div>
  );
}

function PhoneField() {
  const [iso, setIso] = useState(countries[0].iso);
  const { dialCode } = getCountry(iso);

  return (
    <div className="field field--phone">
      <div className="phone-prefix">
        <div className="country-picker">
          <select id="signup-country" aria-label="Country calling code" value={iso} onChange={(event) => setIso(event.target.value)}>
            {countries.map((country) => (
              <option value={country.iso} key={country.iso}>{country.name} ({country.dialCode})</option>
            ))}
          </select>
          <span className="country-display" aria-hidden="true">
            <CountryFlag country={iso} className="country-flag" />
            <span>{dialCode}</span>
            <ChevronDown className="country-chevron" />
          </span>
        </div>
      </div>
      <input type="tel" id="signup-phone" aria-label="Phone Number" placeholder="Phone Number" maxLength={25} required />
    </div>
  );
}

function FormNotice({ notice }: { notice: Notice }) {
  const Icon = notice.type === "error" ? CircleAlert : CircleCheck;
  return (
    <div className={`form-notice form-notice--${notice.type}`} role={notice.type === "error" ? "alert" : "status"}>
      <Icon size={16} aria-hidden="true" /><span>{notice.text}</span>
    </div>
  );
}

function RecoveryDialog({ onClose }: { onClose: () => void }) {
  const [checked, setChecked] = useState(false);
  return (
    <Modal title="Reset your password" subtitle="Try the password reset form. This preview doesn’t send email." icon={<KeyRound size={22} />} onClose={onClose}>
      <form className="modal-form" method="dialog" autoComplete="off" onChange={() => setChecked(false)} onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}>
        <Field icon={Mail} label="Email Address" type="email" id="reset-email" maxLength={254} required />
        {checked && <FormNotice notice={{ type: "success", text: "The email format looks good. No reset link was sent." }} />}
        <button className="primary-button" type="submit">Preview Reset</button>
      </form>
    </Modal>
  );
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  const signup = mode === "signup";
  const [recoveryOpen, setRecoveryOpen] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [passwordVersion, setPasswordVersion] = useState(0);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    let issue: FieldIssue | null = null;

    if (signup) {
      const name = form.querySelector<HTMLInputElement>("#signup-name");
      const phone = form.querySelector<HTMLInputElement>("#signup-phone");
      const company = form.querySelector<HTMLInputElement>("#signup-company");
      const { dialCode } = getCountry(form.querySelector<HTMLSelectElement>("#signup-country")?.value);
      const digits = phone?.value.replace(/[\s().-]/g, "") ?? "";
      if ((name?.value.trim().length ?? 0) < 2) {
        issue = { field: name, text: "Enter a full name with at least two characters." };
      } else if (!/^\d{6,14}$/.test(digits) || dialCode.length + digits.length > 16) {
        issue = { field: phone, text: "Enter a valid phone number for the selected country code." };
      } else if (!company?.value.trim()) {
        issue = { field: company, text: "Enter your company name." };
      }
    } else {
      const companyCode = form.querySelector<HTMLInputElement>("#login-company-code");
      if (!companyCode?.value.trim()) {
        issue = { field: companyCode, text: "Enter your company code." };
      }
    }

    if (issue) {
      setNotice({ type: "error", text: issue.text });
      issue.field?.focus();
      return;
    }

    setPasswordVersion((current) => current + 1);
    setNotice({
      type: "success",
      text: signup
        ? "Your details passed validation. No account was created in this preview."
        : "Your details passed validation. You were not signed in.",
    });
  }

  return (
    <div className={`auth-card auth-card--${mode}`}>
      <header className="auth-card-header">
        <h2 id="auth-form-heading">{signup ? <>Create Your <span>LybCRM</span> Account</> : <>Log In to <span>LybCRM</span></>}</h2>
        <p>{signup ? "Get started in minutes and grow your business faster." : "Access your CRM and continue growing your business."}</p>
      </header>
      {/* The dialog method has no network submission, even before hydration. */}
      <form className="auth-form" method="dialog" autoComplete="off" onSubmit={handleSubmit} onChange={() => setNotice(null)} aria-labelledby="auth-form-heading">
        <div className="fields">
          {signup ? (
            <Field icon={UserRound} label="Full Name" id="signup-name" minLength={2} maxLength={100} required />
          ) : (
            <Field icon={Building2} label="Company Code" id="login-company-code" maxLength={64} autoCapitalize="none" spellCheck={false} required />
          )}
          <Field icon={Mail} label="Email Address" type="email" id={`${mode}-email`} maxLength={254} required />
          {signup && <PhoneField />}
          {signup && <Field icon={Building2} label="Company Name" id="signup-company" maxLength={120} required />}
          <PasswordField key={passwordVersion} id={`${mode}-password`} minimum={signup ? 8 : undefined} />
        </div>
        {!signup && (
          <div className="login-options">
            <label className="remember"><input type="checkbox" defaultChecked /><span>Remember me</span></label>
            <button type="button" className="text-link forgot-link" onClick={() => setRecoveryOpen(true)}>Forgot password?</button>
          </div>
        )}
        {notice && <FormNotice notice={notice} />}
        <button className="primary-button auth-submit" type="submit">{signup ? "Create Account" : "Log In"}</button>
      </form>
      <p className="auth-card-footer">
        {signup ? "Already have an account?" : "Don’t have an account?"}{" "}
        <Link href={signup ? "/login" : "/create-account"} className="text-link">{signup ? "Log In" : "Create Account"}</Link>
      </p>
      {recoveryOpen && <RecoveryDialog onClose={() => setRecoveryOpen(false)} />}
    </div>
  );
}
