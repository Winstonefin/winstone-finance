"use client";

import { useState, useRef } from "react";
import TermsModal from "@/app/components/TermsModal";
import ResponsibleLendingModal from "@/app/components/ResponsibleLendingModal";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown, Check, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle,
  Mail, Phone, User, Users, Calendar, Building2, Briefcase,
  MapPin, DollarSign, CreditCard, Heart, Globe, Car, Home, Clock, RefreshCw,
} from "lucide-react";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

// ─── Types ────────────────────────────────────────────────────────────────────

type FormData = {
  firstName: string; lastName: string; email: string; phone: string;
  dob: string; gender: string; maritalStatus: string; residencyStatus: string; dependents: string;
  licenseType: string; licenseNumber: string; licenseVersion: string; licenseExpiry: string;
  addressLine1: string; livingSituation: string; timeAtAddressYears: string; timeAtAddressMonths: string;
  paymentAmount: string; paymentFrequency: string;
  employmentStatus: string; weeklyEarnings: string; company: string; jobTitle: string;
  timeAtEmployerYears: string; timeAtEmployerMonths: string;
  acceptedTerms: boolean;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initial: FormData = {
  firstName: "", lastName: "", email: "", phone: "",
  dob: "", gender: "", maritalStatus: "", residencyStatus: "", dependents: "",
  licenseType: "", licenseNumber: "", licenseVersion: "", licenseExpiry: "",
  addressLine1: "", livingSituation: "", timeAtAddressYears: "", timeAtAddressMonths: "",
  paymentAmount: "", paymentFrequency: "",
  employmentStatus: "", weeklyEarnings: "", company: "", jobTitle: "",
  timeAtEmployerYears: "", timeAtEmployerMonths: "",
  acceptedTerms: false,
};

const steps = [
  { number: 1, label: "Personal" },
  { number: 2, label: "License & Address" },
  { number: 3, label: "Employment" },
  { number: 4, label: "Review" },
];

// ─── Business logic helpers ───────────────────────────────────────────────────

const licenseNeedsDetails = (t: string) =>
  t !== "" && t !== "Overseas Licence" && t !== "No Licence";

const employmentNeedsEmployer = (s: string) =>
  s !== "" && s !== "Beneficiary" && s !== "Retired" && s !== "Unemployed";

function validateStep(step: number, form: FormData): FormErrors {
  const errors: FormErrors = {};

  if (step === 0) {
    if (!form.firstName.trim() || form.firstName.trim().length < 2)
      errors.firstName = "Enter a valid first name (at least 2 characters)";
    if (!form.lastName.trim() || form.lastName.trim().length < 2)
      errors.lastName = "Enter a valid last name (at least 2 characters)";

    const emailRe = /^[A-Z0-9._%+-]+@([A-Z0-9-]+\.)+[A-Z]{2,4}$/i;
    if (!form.email || !emailRe.test(form.email))
      errors.email = "Enter a valid email address";

    const phone = form.phone.replace(/[\s\-()+]/g, "");
    const phoneRe = /^\d{7,15}$/;
    if (!phone || !phoneRe.test(phone))
      errors.phone = "Enter a valid phone number";

    if (!form.dob) {
      errors.dob = "Date of birth is required";
    } else {
      const dob = new Date(form.dob);
      const age = Math.floor((Date.now() - dob.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
      if (age < 18) errors.dob = "You must be at least 18 years old";
      else if (age >= 100) errors.dob = "Please enter a valid date of birth";
    }

    if (!form.residencyStatus) errors.residencyStatus = "Please select your residency status";
  }

  if (step === 1) {
    if (!form.licenseType) {
      errors.licenseType = "Please select your licence type";
    } else if (licenseNeedsDetails(form.licenseType)) {
      const dlNumRe = /^[A-Za-z]{2}[0-9]{6}$/;
      if (!dlNumRe.test(form.licenseNumber))
        errors.licenseNumber = "Format: 2 letters + 6 digits (e.g. AB123456)";

      const dlVerRe = /^\d{3}$/;
      if (!dlVerRe.test(form.licenseVersion))
        errors.licenseVersion = "Must be exactly 3 digits (e.g. 123)";

      if (!form.licenseExpiry) {
        errors.licenseExpiry = "Expiry date is required";
      } else {
        const expiry = new Date(form.licenseExpiry);
        const today = new Date(); today.setHours(0, 0, 0, 0);
        if (expiry < today) errors.licenseExpiry = "Your licence has expired";
      }
    }

    if (!form.addressLine1.trim())
      errors.addressLine1 = "Please enter your address";
  }

  if (step === 2) {
    if (!form.employmentStatus) errors.employmentStatus = "Please select your employment status";
    if (!form.weeklyEarnings.trim()) errors.weeklyEarnings = "Please enter your approximate weekly earnings";

    if (form.employmentStatus && employmentNeedsEmployer(form.employmentStatus)) {
      if (!form.company.trim()) errors.company = "Please enter your employer or company name";
      if (!form.jobTitle.trim()) errors.jobTitle = "Please enter your job title";
    }
  }

  if (step === 3) {
    if (!form.acceptedTerms)
      errors.acceptedTerms = "You must accept the Terms & Conditions to submit";
  }

  return errors;
}

// ─── Primitives ───────────────────────────────────────────────────────────────

const inputBase =
  "w-full py-3 rounded-lg border bg-white font-body text-[14px] text-charcoal placeholder:text-sage/40 focus:outline-none focus:ring-2 transition-colors duration-150";
const inputNormal = "border-mist focus:ring-forest-green/20 focus:border-forest-green";
const inputError  = "border-red-400 focus:ring-red-200 focus:border-red-400";

type IconType = React.ElementType;

function FieldError({ msg }: { msg: string }) {
  return (
    <div className="flex items-center gap-1.5 mt-1">
      <AlertCircle size={11} className="text-red-500 shrink-0" aria-hidden="true" />
      <span className="font-body text-[11px] text-red-500">{msg}</span>
    </div>
  );
}

function Field({ label, required, error, children }: {
  label: string; required?: boolean; error?: string; children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-body text-[12px] font-semibold text-charcoal/70 tracking-wide uppercase">
        {label}{required && <span className="text-gold ml-0.5">*</span>}
      </label>
      {children}
      {error && <FieldError msg={error} />}
    </div>
  );
}

function Input({ value, onChange, placeholder, type = "text", required, icon: Icon, error }: {
  value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; required?: boolean; icon?: IconType; error?: boolean;
}) {
  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">
          <Icon size={15} className="text-sage/70" />
        </div>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className={`${inputBase} ${error ? inputError : inputNormal} ${Icon ? "pl-10 pr-4" : "px-4"}`}
      />
    </div>
  );
}

function Select({ value, onChange, children, icon: Icon, error }: {
  value: string; onChange: (v: string) => void; children: React.ReactNode; icon?: IconType; error?: boolean;
}) {
  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" aria-hidden="true">
          <Icon size={15} className="text-sage/70" />
        </div>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputBase} ${error ? inputError : inputNormal} appearance-none ${Icon ? "pl-10" : "px-4"} pr-10 cursor-pointer`}
      >
        {children}
      </select>
      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-sage/70 pointer-events-none" aria-hidden="true" />
    </div>
  );
}

function SectionHeading({ children, step }: { children: React.ReactNode; step?: number }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <span className="w-1 h-5 rounded-full bg-gold shrink-0" aria-hidden="true" />
        <h3 className="font-heading text-[20px] font-bold text-charcoal">{children}</h3>
      </div>
      {step && (
        <span className="font-body text-[11px] font-semibold text-sage bg-frost border border-mist px-2.5 py-1 rounded-full">
          Step {step} of 4
        </span>
      )}
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-2.5 border-b border-mist last:border-0">
      <span className="font-body text-[13px] text-sage">{label}</span>
      <span className="font-body text-[13px] font-medium text-charcoal text-right max-w-[55%]">{value || "—"}</span>
    </div>
  );
}

// ─── Step content ─────────────────────────────────────────────────────────────

function PersonalStep({ f, set, errors }: {
  f: FormData; set: (k: keyof FormData, v: string) => void; errors: FormErrors;
}) {
  return (
    <div className="flex flex-col gap-5">
      <SectionHeading step={1}>Personal Information</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="First Name" required error={errors.firstName}>
          <Input icon={User} value={f.firstName} onChange={(v) => set("firstName", v)} placeholder="John" required error={!!errors.firstName} />
        </Field>
        <Field label="Last Name" required error={errors.lastName}>
          <Input icon={User} value={f.lastName} onChange={(v) => set("lastName", v)} placeholder="Smith" required error={!!errors.lastName} />
        </Field>
        <Field label="Email Address" required error={errors.email}>
          <Input icon={Mail} type="email" value={f.email} onChange={(v) => set("email", v)} placeholder="john@example.com" required error={!!errors.email} />
        </Field>
        <Field label="Phone Number" required error={errors.phone}>
          <Input icon={Phone} type="tel" value={f.phone} onChange={(v) => set("phone", v)} placeholder="021 000 0000" required error={!!errors.phone} />
        </Field>
        <Field label="Date of Birth" required error={errors.dob}>
          <Input icon={Calendar} type="date" value={f.dob} onChange={(v) => set("dob", v)} required error={!!errors.dob} />
        </Field>
        <Field label="Gender">
          <Select icon={User} value={f.gender} onChange={(v) => set("gender", v)}>
            <option value="">Select gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Non-binary</option>
            <option>Prefer not to say</option>
          </Select>
        </Field>
        <Field label="Marital Status">
          <Select icon={Heart} value={f.maritalStatus} onChange={(v) => set("maritalStatus", v)}>
            <option value="">Select status</option>
            <option>Single</option>
            <option>Married</option>
            <option>De Facto</option>
            <option>Divorced</option>
            <option>Separated</option>
            <option>Widowed</option>
          </Select>
        </Field>
        <Field label="Residency Status" required error={errors.residencyStatus}>
          <Select icon={Globe} value={f.residencyStatus} onChange={(v) => set("residencyStatus", v)} error={!!errors.residencyStatus}>
            <option value="">Select status</option>
            <option>NZ Citizen</option>
            <option>Permanent Resident</option>
            <option>Resident Visa</option>
            <option>Work Visa</option>
            <option>Student Visa</option>
            <option>Refugee</option>
          </Select>
        </Field>
        <Field label="Number of Dependents">
          <Select icon={Users} value={f.dependents} onChange={(v) => set("dependents", v)}>
            <option value="">Select</option>
            {["0","1","2","3","4","5+"].map((n) => <option key={n}>{n}</option>)}
          </Select>
        </Field>
      </div>
    </div>
  );
}

function LicenseAddressStep({ f, set, onLicenseTypeChange, errors }: {
  f: FormData;
  set: (k: keyof FormData, v: string) => void;
  onLicenseTypeChange: (v: string) => void;
  errors: FormErrors;
}) {
  const showLicenseDetails = licenseNeedsDetails(f.licenseType);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <SectionHeading step={2}>Driving Licence</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Licence Type" required error={errors.licenseType}>
            <Select icon={Car} value={f.licenseType} onChange={onLicenseTypeChange} error={!!errors.licenseType}>
              <option value="">Select type</option>
              <option>Full Licence</option>
              <option>Restricted</option>
              <option>Learner</option>
              <option>Overseas Licence</option>
              <option>No Licence</option>
            </Select>
          </Field>

          {showLicenseDetails && (
            <>
              <Field label="Licence Number" required error={errors.licenseNumber}>
                <Input
                  icon={CreditCard}
                  value={f.licenseNumber}
                  onChange={(v) => set("licenseNumber", v.toUpperCase())}
                  placeholder="AB123456"
                  required
                  error={!!errors.licenseNumber}
                />
              </Field>
              <Field label="Licence Version" required error={errors.licenseVersion}>
                <Input
                  value={f.licenseVersion}
                  onChange={(v) => set("licenseVersion", v)}
                  placeholder="123"
                  required
                  error={!!errors.licenseVersion}
                />
              </Field>
              <Field label="Expiry Date" required error={errors.licenseExpiry}>
                <Input
                  icon={Calendar}
                  type="date"
                  value={f.licenseExpiry}
                  onChange={(v) => set("licenseExpiry", v)}
                  required
                  error={!!errors.licenseExpiry}
                />
              </Field>
            </>
          )}

          {!showLicenseDetails && f.licenseType !== "" && (
            <div className="sm:col-span-1 flex items-center gap-2.5 p-4 rounded-xl bg-forest-green/5 border border-forest-green/15">
              <CheckCircle2 size={16} className="text-forest-green shrink-0" aria-hidden="true" />
              <span className="font-body text-[13px] text-forest-green">
                {f.licenseType === "No Licence"
                  ? "No licence details required — we still welcome your application."
                  : "Overseas licence accepted — no NZ licence number needed."}
              </span>
            </div>
          )}
        </div>
      </div>

      <div>
        <SectionHeading>Property Address</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Address Line 1" required error={errors.addressLine1} >
            <Input icon={MapPin} value={f.addressLine1} onChange={(v) => set("addressLine1", v)} placeholder="123 Main Street, Auckland" required error={!!errors.addressLine1} />
          </Field>
          <Field label="Living Situation">
            <Select icon={Home} value={f.livingSituation} onChange={(v) => set("livingSituation", v)}>
              <option value="">Select</option>
              <option>Renting</option>
              <option>Boarding</option>
              <option>Living with Parents</option>
              <option>Mortgage</option>
              <option>Own (No Mortgage)</option>
            </Select>
          </Field>
          <Field label="Time at Address (Years)">
            <Select icon={Clock} value={f.timeAtAddressYears} onChange={(v) => set("timeAtAddressYears", v)}>
              <option value="">Select</option>
              {["0","1","2","3","4","5","6","7","8","9","10+"].map((n) => <option key={n}>{n}</option>)}
            </Select>
          </Field>
          <Field label="Time at Address (Months)">
            <Select icon={Clock} value={f.timeAtAddressMonths} onChange={(v) => set("timeAtAddressMonths", v)}>
              <option value="">Select</option>
              {["0","1","2","3","4","5","6","7","8","9","10","11"].map((n) => <option key={n}>{n}</option>)}
            </Select>
          </Field>
          <Field label="Weekly / Fortnightly Housing Payment ($)">
            <Input icon={DollarSign} type="number" value={f.paymentAmount} onChange={(v) => set("paymentAmount", v)} placeholder="0.00" />
          </Field>
          <Field label="Payment Frequency">
            <Select icon={RefreshCw} value={f.paymentFrequency} onChange={(v) => set("paymentFrequency", v)}>
              <option value="">Select</option>
              <option>Weekly</option>
              <option>Fortnightly</option>
              <option>Monthly</option>
            </Select>
          </Field>
        </div>
      </div>
    </div>
  );
}

function EmploymentStep({ f, set, onEmploymentStatusChange, errors }: {
  f: FormData;
  set: (k: keyof FormData, v: string) => void;
  onEmploymentStatusChange: (v: string) => void;
  errors: FormErrors;
}) {
  const showEmployerFields = employmentNeedsEmployer(f.employmentStatus);

  return (
    <div className="flex flex-col gap-5">
      <SectionHeading step={3}>Employment Details</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Employment Status" required error={errors.employmentStatus}>
          <Select icon={Briefcase} value={f.employmentStatus} onChange={onEmploymentStatusChange} error={!!errors.employmentStatus}>
            <option value="">Select status</option>
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Casual</option>
            <option>Self-Employed</option>
            <option>Beneficiary</option>
            <option>Retired</option>
            <option>Unemployed</option>
          </Select>
        </Field>
        <Field label="Approx. Weekly Earnings ($)" required error={errors.weeklyEarnings}>
          <Input icon={DollarSign} type="number" value={f.weeklyEarnings} onChange={(v) => set("weeklyEarnings", v)} placeholder="0.00" required error={!!errors.weeklyEarnings} />
        </Field>

        {showEmployerFields && (
          <>
            <Field label="Employer / Company" error={errors.company}>
              <Input icon={Building2} value={f.company} onChange={(v) => set("company", v)} placeholder="Acme Ltd" error={!!errors.company} />
            </Field>
            <Field label="Job Title" error={errors.jobTitle}>
              <Input icon={Briefcase} value={f.jobTitle} onChange={(v) => set("jobTitle", v)} placeholder="Sales Manager" error={!!errors.jobTitle} />
            </Field>
            <Field label="Time at Employer (Years)">
              <Select icon={Clock} value={f.timeAtEmployerYears} onChange={(v) => set("timeAtEmployerYears", v)}>
                <option value="">Select</option>
                {["0","1","2","3","4","5","6","7","8","9","10+"].map((n) => <option key={n}>{n}</option>)}
              </Select>
            </Field>
            <Field label="Time at Employer (Months)">
              <Select icon={Clock} value={f.timeAtEmployerMonths} onChange={(v) => set("timeAtEmployerMonths", v)}>
                <option value="">Select</option>
                {["0","1","2","3","4","5","6","7","8","9","10","11"].map((n) => <option key={n}>{n}</option>)}
              </Select>
            </Field>
          </>
        )}

        {f.employmentStatus && !showEmployerFields && (
          <div className="sm:col-span-2 flex items-center gap-2.5 p-4 rounded-xl bg-forest-green/5 border border-forest-green/15">
            <CheckCircle2 size={16} className="text-forest-green shrink-0" aria-hidden="true" />
            <span className="font-body text-[13px] text-forest-green">
              No employer details required for your selected employment status.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function ReviewStep({ f, onAccept, errors }: {
  f: FormData; onAccept: (v: boolean) => void; errors: FormErrors;
}) {
  const [termsOpen, setTermsOpen] = useState(false);
  const [lendingOpen, setLendingOpen] = useState(false);
  const groups = [
    {
      title: "Personal Information",
      rows: [
        { label: "Full Name",         value: `${f.firstName} ${f.lastName}` },
        { label: "Email",             value: f.email },
        { label: "Phone",             value: f.phone },
        { label: "Date of Birth",     value: f.dob },
        { label: "Gender",            value: f.gender },
        { label: "Marital Status",    value: f.maritalStatus },
        { label: "Residency Status",  value: f.residencyStatus },
        { label: "Dependents",        value: f.dependents },
      ],
    },
    {
      title: "Driving Licence",
      rows: [
        { label: "Type",    value: f.licenseType },
        ...(licenseNeedsDetails(f.licenseType) ? [
          { label: "Number",  value: f.licenseNumber },
          { label: "Version", value: f.licenseVersion },
          { label: "Expiry",  value: f.licenseExpiry },
        ] : []),
      ],
    },
    {
      title: "Address",
      rows: [
        { label: "Address",          value: f.addressLine1 },
        { label: "Living Situation", value: f.livingSituation },
        { label: "Time at Address",  value: [f.timeAtAddressYears && `${f.timeAtAddressYears}y`, f.timeAtAddressMonths && `${f.timeAtAddressMonths}m`].filter(Boolean).join(" ") },
        { label: "Housing Payment",  value: f.paymentAmount ? `$${f.paymentAmount} ${f.paymentFrequency}` : "" },
      ],
    },
    {
      title: "Employment",
      rows: [
        { label: "Status",         value: f.employmentStatus },
        { label: "Weekly Earnings",value: f.weeklyEarnings ? `$${f.weeklyEarnings}` : "" },
        ...(employmentNeedsEmployer(f.employmentStatus) ? [
          { label: "Employer",       value: f.company },
          { label: "Job Title",      value: f.jobTitle },
          { label: "Time at Employer", value: [f.timeAtEmployerYears && `${f.timeAtEmployerYears}y`, f.timeAtEmployerMonths && `${f.timeAtEmployerMonths}m`].filter(Boolean).join(" ") },
        ] : []),
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading>Review Your Application</SectionHeading>
      {groups.map((g) => (
        <div key={g.title} className="rounded-xl border border-mist overflow-hidden">
          <div className="bg-frost px-4 py-2.5 border-b border-mist">
            <span className="font-body text-[12px] font-semibold text-forest-green tracking-[0.05em] uppercase">{g.title}</span>
          </div>
          <div className="px-4 divide-y divide-mist">
            {g.rows.map((r) => <ReviewRow key={r.label} label={r.label} value={r.value} />)}
          </div>
        </div>
      ))}

      {/* Terms */}
      <TermsModal isOpen={termsOpen} onClose={() => setTermsOpen(false)} />
      <ResponsibleLendingModal isOpen={lendingOpen} onClose={() => setLendingOpen(false)} />

      <div className={`rounded-xl border p-5 bg-frost ${errors.acceptedTerms ? "border-red-400" : "border-mist"}`}>
        <p className="font-body text-[13px] text-sage leading-[1.65] mb-4">
          Please read and accept our{" "}
          <button
            type="button"
            onClick={() => setTermsOpen(true)}
            className="text-forest-green font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green rounded-sm"
          >
            Terms &amp; Conditions
          </button>{" "}
          and{" "}
          <button
            type="button"
            onClick={() => setLendingOpen(true)}
            className="text-forest-green font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green rounded-sm"
          >
            Responsible Lending Policy
          </button>{" "}
          before submitting your application.
        </p>
        <label className="flex items-start gap-3 cursor-pointer group">
          <div className="relative mt-0.5 shrink-0">
            <input
              type="checkbox"
              checked={f.acceptedTerms}
              onChange={(e) => onAccept(e.target.checked)}
              className="sr-only"
            />
            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors duration-150 ${f.acceptedTerms ? "bg-forest-green border-forest-green" : errors.acceptedTerms ? "bg-white border-red-400" : "bg-white border-mist group-hover:border-forest-green/50"}`}>
              {f.acceptedTerms && <Check size={12} className="text-white" aria-hidden="true" />}
            </div>
          </div>
          <span className="font-body text-[13px] text-charcoal leading-snug">
            I have read and agree to the Terms &amp; Conditions and Responsible Lending Policy.
          </span>
        </label>
        {errors.acceptedTerms && <FieldError msg={errors.acceptedTerms} />}
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ApplicationForm() {
  const [form, setForm] = useState<FormData>(initial);
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    if (topRef.current) {
      const y = topRef.current.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const set = (key: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (fieldErrors[key]) setFieldErrors((e) => ({ ...e, [key]: undefined }));
  };

  // When licence type changes, clear licence detail fields if not needed
  const handleLicenseTypeChange = (v: string) => {
    setForm((f) => ({
      ...f,
      licenseType: v,
      ...(v === "Overseas Licence" || v === "No Licence"
        ? { licenseNumber: "", licenseVersion: "", licenseExpiry: "" }
        : {}),
    }));
    setFieldErrors((e) => ({ ...e, licenseType: undefined, licenseNumber: undefined, licenseVersion: undefined, licenseExpiry: undefined }));
  };

  // When employment status changes, clear employer fields if not needed
  const handleEmploymentStatusChange = (v: string) => {
    setForm((f) => ({
      ...f,
      employmentStatus: v,
      ...(!employmentNeedsEmployer(v)
        ? { company: "", jobTitle: "", timeAtEmployerYears: "", timeAtEmployerMonths: "" }
        : {}),
    }));
    setFieldErrors((e) => ({ ...e, employmentStatus: undefined, company: undefined, jobTitle: undefined }));
  };

  const next = () => {
    const errors = validateStep(currentStep, form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      scrollToTop();
      return;
    }
    setFieldErrors({});
    setDirection(1);
    setCurrentStep((s) => s + 1);
    scrollToTop();
  };

  const prev = () => {
    setFieldErrors({});
    setDirection(-1);
    setCurrentStep((s) => s - 1);
    scrollToTop();
  };

  const submit = async () => {
    const errors = validateStep(3, form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/submit-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName, lastName: form.lastName, email: form.email, phone: form.phone,
          dob: form.dob, gender: form.gender, maritalStatus: form.maritalStatus,
          residencyStatus: form.residencyStatus, dependents: form.dependents,
          licenseType: form.licenseType, licenseNumber: form.licenseNumber,
          licenseVersion: form.licenseVersion, licenseExpiry: form.licenseExpiry,
          addressLine1: form.addressLine1, livingSituation: form.livingSituation,
          timeAtAddressYears: form.timeAtAddressYears, timeAtAddressMonths: form.timeAtAddressMonths,
          paymentAmount: form.paymentAmount, paymentFrequency: form.paymentFrequency,
          employmentStatus: form.employmentStatus, weeklyEarnings: form.weeklyEarnings,
          company: form.company, jobTitle: form.jobTitle,
          timeAtEmployerYears: form.timeAtEmployerYears, timeAtEmployerMonths: form.timeAtEmployerMonths,
        }),
      });
      if (!res.ok) throw new Error("server");
      setDirection(1);
      setSubmitted(true);
      scrollToTop();
    } catch {
      setSubmitError("Something went wrong sending your application. Please call us on 027 88 44 006 or try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const errorCount = Object.values(fieldErrors).filter(Boolean).length;

  if (submitted) {
    return (
      <motion.div
        className="flex flex-col items-center text-center py-16 px-6"
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } } }}
      >
        <motion.div
          className="w-16 h-16 rounded-full bg-forest-green/10 flex items-center justify-center mb-6"
          variants={{ hidden: { opacity: 0, scale: 0.6 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease } } }}
        >
          <CheckCircle2 size={32} className="text-forest-green" aria-hidden="true" />
        </motion.div>
        <motion.h2
          className="font-heading text-[30px] font-bold text-charcoal mb-3"
          variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
        >
          Application Submitted!
        </motion.h2>
        <motion.p
          className="font-body text-[15px] text-sage leading-[1.7] max-w-sm mb-8"
          variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
        >
          Thank you, {form.firstName}. Our team will review your application and be in touch within 24 hours.
        </motion.p>
        <motion.div
          className="h-[3px] w-12 rounded-full bg-gradient-to-r from-gold to-gold/30"
          aria-hidden="true"
          variants={{ hidden: { opacity: 0, scaleX: 0 }, visible: { opacity: 1, scaleX: 1, transition: { duration: 0.5, ease } } }}
        />
      </motion.div>
    );
  }

  return (
    <div ref={topRef}>
      {/* Step progress */}
      <div className="flex items-start mb-10" aria-label="Application progress">
        {steps.map((step, i) => (
          <div key={step.number} className="flex items-start flex-1">
            <div className="flex flex-col items-center w-full">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-body text-[13px] font-bold shrink-0 transition-colors duration-300 shadow-sm ${
                  i < currentStep
                    ? "bg-forest-green text-warm-white shadow-[0_2px_8px_rgba(27,77,46,0.3)]"
                    : i === currentStep
                    ? "bg-gold text-midnight shadow-[0_2px_8px_rgba(201,162,39,0.35)]"
                    : "bg-white border-2 border-mist text-sage"
                }`}
                aria-current={i === currentStep ? "step" : undefined}
              >
                {i < currentStep ? <Check size={16} aria-hidden="true" /> : step.number}
              </div>
              <span className={`font-body text-[11px] mt-2 text-center leading-tight ${
                i === currentStep ? "text-forest-green font-semibold" :
                i < currentStep ? "text-forest-green/70" : "text-sage"
              }`}>
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`h-[2px] flex-1 mt-5 mx-1 rounded-full transition-colors duration-500 ${i < currentStep ? "bg-forest-green" : "bg-mist"}`}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>

      {/* Validation summary banner */}
      <AnimatePresence>
        {errorCount > 0 && (
          <motion.div
            className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease }}
          >
            <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
            <span className="font-body text-[13px] text-red-600">
              Please fix {errorCount} {errorCount === 1 ? "issue" : "issues"} below before continuing.
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step content */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentStep}
          className="mb-8"
          initial={{ opacity: 0, x: direction * 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -40 }}
          transition={{ duration: 0.32, ease }}
        >
          {currentStep === 0 && <PersonalStep f={form} set={set} errors={fieldErrors} />}
          {currentStep === 1 && (
            <LicenseAddressStep
              f={form}
              set={set}
              onLicenseTypeChange={handleLicenseTypeChange}
              errors={fieldErrors}
            />
          )}
          {currentStep === 2 && (
            <EmploymentStep
              f={form}
              set={set}
              onEmploymentStatusChange={handleEmploymentStatusChange}
              errors={fieldErrors}
            />
          )}
          {currentStep === 3 && (
            <ReviewStep
              f={form}
              onAccept={(v) => { setForm((f) => ({ ...f, acceptedTerms: v })); setFieldErrors((e) => ({ ...e, acceptedTerms: undefined })); }}
              errors={fieldErrors}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className={`flex gap-3 ${currentStep > 0 ? "justify-between" : "justify-end"}`}>
        {currentStep > 0 && (
          <button
            onClick={prev}
            className="inline-flex items-center gap-2 font-body text-[14px] font-semibold text-charcoal bg-white border border-mist px-5 py-3 rounded-md hover:border-forest-green/30 hover:text-forest-green transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 group"
          >
            <ArrowLeft size={14} aria-hidden="true" className="group-hover:-translate-x-0.5 transition-transform duration-200" />
            Back
          </button>
        )}
        {currentStep < steps.length - 1 ? (
          <button
            onClick={next}
            className="inline-flex items-center gap-2 font-body text-[14px] font-semibold text-warm-white bg-forest-green px-6 py-3 rounded-md hover:bg-emerald-green transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 group shadow-[0_4px_16px_rgba(27,77,46,0.20)]"
          >
            Continue
            <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform duration-200" />
          </button>
        ) : (
          <button
            onClick={submit}
            disabled={submitting}
            className="inline-flex items-center gap-2 font-body text-[14px] font-semibold text-midnight bg-gold px-6 py-3 rounded-md hover:brightness-110 transition-[filter] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 group shadow-[0_4px_16px_rgba(201,162,39,0.30)] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <svg className="animate-spin w-4 h-4 shrink-0 motion-reduce:animate-none" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                Sending…
              </>
            ) : (
              <>
                Submit Application
                <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform duration-200" />
              </>
            )}
          </button>
        )}
      </div>

      {submitError && (
        <motion.div
          className="mt-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease }}
        >
          <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
          <span className="font-body text-[13px] text-red-600">{submitError}</span>
        </motion.div>
      )}
      <p className="font-body text-[12px] text-sage mt-4 text-center">
        *Fields marked with <span className="text-gold">*</span> are required. Your information is kept strictly confidential.
      </p>
    </div>
  );
}
