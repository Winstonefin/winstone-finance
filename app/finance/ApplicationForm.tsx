"use client";

import { useState, useRef } from "react";
import { ChevronDown, Check, ArrowRight, ArrowLeft, CheckCircle2, Mail, Phone, User, Users, Calendar, Building2, Briefcase, MapPin, DollarSign, CreditCard, Heart, Globe, Car, Home, Clock, RefreshCw } from "lucide-react";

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

const requiredByStep: (keyof FormData)[][] = [
  ["firstName", "lastName", "email", "phone", "dob", "residencyStatus"],
  ["licenseType", "licenseNumber", "licenseVersion", "licenseExpiry", "addressLine1"],
  ["employmentStatus", "weeklyEarnings"],
  ["acceptedTerms"],
];

// ─── Primitives ───────────────────────────────────────────────────────────────

const inputCls =
  "w-full py-3 rounded-lg border border-mist bg-white font-body text-[14px] text-charcoal placeholder:text-sage/40 focus:outline-none focus:ring-2 focus:ring-forest-green/20 focus:border-forest-green transition-colors duration-150";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-body text-[12px] font-semibold text-charcoal/70 tracking-wide uppercase">
        {label}{required && <span className="text-gold ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

type IconType = React.ElementType;

function Input({ value, onChange, placeholder, type = "text", required, icon: Icon }: {
  value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; required?: boolean; icon?: IconType;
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
        className={`${inputCls} ${Icon ? "pl-10 pr-4" : "px-4"}`}
      />
    </div>
  );
}

function Select({ value, onChange, children, icon: Icon }: {
  value: string; onChange: (v: string) => void; children: React.ReactNode; icon?: IconType;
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
        className={`${inputCls} appearance-none ${Icon ? "pl-10" : "px-4"} pr-10 cursor-pointer`}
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

function PersonalStep({ f, set }: { f: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="flex flex-col gap-5">
      <SectionHeading step={1}>Personal Information</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="First Name" required>
          <Input icon={User} value={f.firstName} onChange={(v) => set("firstName", v)} placeholder="John" required />
        </Field>
        <Field label="Last Name" required>
          <Input icon={User} value={f.lastName} onChange={(v) => set("lastName", v)} placeholder="Smith" required />
        </Field>
        <Field label="Email Address" required>
          <Input icon={Mail} type="email" value={f.email} onChange={(v) => set("email", v)} placeholder="john@example.com" required />
        </Field>
        <Field label="Phone Number" required>
          <Input icon={Phone} type="tel" value={f.phone} onChange={(v) => set("phone", v)} placeholder="021 000 0000" required />
        </Field>
        <Field label="Date of Birth" required>
          <Input icon={Calendar} type="date" value={f.dob} onChange={(v) => set("dob", v)} required />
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
        <Field label="Residency Status" required>
          <Select icon={Globe} value={f.residencyStatus} onChange={(v) => set("residencyStatus", v)}>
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

function LicenseAddressStep({ f, set }: { f: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <SectionHeading step={2}>Driving Licence</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Licence Type" required>
            <Select icon={Car} value={f.licenseType} onChange={(v) => set("licenseType", v)}>
              <option value="">Select type</option>
              <option>Full Licence</option>
              <option>Restricted</option>
              <option>Learner</option>
              <option>Overseas Licence</option>
            </Select>
          </Field>
          <Field label="Licence Number" required>
            <Input icon={CreditCard} value={f.licenseNumber} onChange={(v) => set("licenseNumber", v)} placeholder="AB123456" required />
          </Field>
          <Field label="Licence Version" required>
            <Input value={f.licenseVersion} onChange={(v) => set("licenseVersion", v)} placeholder="123" required />
          </Field>
          <Field label="Expiry Date" required>
            <Input icon={Calendar} type="date" value={f.licenseExpiry} onChange={(v) => set("licenseExpiry", v)} required />
          </Field>
        </div>
      </div>

      <div>
        <SectionHeading>Property Address</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Address Line 1" required>
            <Input icon={MapPin} value={f.addressLine1} onChange={(v) => set("addressLine1", v)} placeholder="123 Main Street, Auckland" required />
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

function EmploymentStep({ f, set }: { f: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="flex flex-col gap-5">
      <SectionHeading step={3}>Employment Details</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Employment Status" required>
          <Select icon={Briefcase} value={f.employmentStatus} onChange={(v) => set("employmentStatus", v)}>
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
        <Field label="Approx. Weekly Earnings ($)" required>
          <Input icon={DollarSign} type="number" value={f.weeklyEarnings} onChange={(v) => set("weeklyEarnings", v)} placeholder="0.00" required />
        </Field>
        <Field label="Employer / Company">
          <Input icon={Building2} value={f.company} onChange={(v) => set("company", v)} placeholder="Acme Ltd" />
        </Field>
        <Field label="Job Title">
          <Input icon={Briefcase} value={f.jobTitle} onChange={(v) => set("jobTitle", v)} placeholder="Sales Manager" />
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
      </div>
    </div>
  );
}

function ReviewStep({ f, onAccept }: { f: FormData; onAccept: (v: boolean) => void }) {
  const groups = [
    {
      title: "Personal Information",
      rows: [
        { label: "Full Name", value: `${f.firstName} ${f.lastName}` },
        { label: "Email", value: f.email },
        { label: "Phone", value: f.phone },
        { label: "Date of Birth", value: f.dob },
        { label: "Gender", value: f.gender },
        { label: "Marital Status", value: f.maritalStatus },
        { label: "Residency Status", value: f.residencyStatus },
        { label: "Dependents", value: f.dependents },
      ],
    },
    {
      title: "Driving Licence",
      rows: [
        { label: "Type", value: f.licenseType },
        { label: "Number", value: f.licenseNumber },
        { label: "Version", value: f.licenseVersion },
        { label: "Expiry", value: f.licenseExpiry },
      ],
    },
    {
      title: "Address",
      rows: [
        { label: "Address", value: f.addressLine1 },
        { label: "Living Situation", value: f.livingSituation },
        { label: "Time at Address", value: [f.timeAtAddressYears && `${f.timeAtAddressYears}y`, f.timeAtAddressMonths && `${f.timeAtAddressMonths}m`].filter(Boolean).join(" ") },
        { label: "Housing Payment", value: f.paymentAmount ? `$${f.paymentAmount} ${f.paymentFrequency}` : "" },
      ],
    },
    {
      title: "Employment",
      rows: [
        { label: "Status", value: f.employmentStatus },
        { label: "Weekly Earnings", value: f.weeklyEarnings ? `$${f.weeklyEarnings}` : "" },
        { label: "Employer", value: f.company },
        { label: "Job Title", value: f.jobTitle },
        { label: "Time at Employer", value: [f.timeAtEmployerYears && `${f.timeAtEmployerYears}y`, f.timeAtEmployerMonths && `${f.timeAtEmployerMonths}m`].filter(Boolean).join(" ") },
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
      <div className="rounded-xl border border-mist p-5 bg-frost">
        <p className="font-body text-[13px] text-sage leading-[1.65] mb-4">
          Please read and accept our{" "}
          <a href="/terms" className="text-forest-green font-semibold hover:underline focus-visible:outline-none">
            Terms &amp; Conditions
          </a>{" "}
          and{" "}
          <a href="/responsible-lending" className="text-forest-green font-semibold hover:underline focus-visible:outline-none">
            Responsible Lending Policy
          </a>{" "}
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
            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors duration-150 ${f.acceptedTerms ? "bg-forest-green border-forest-green" : "bg-white border-mist group-hover:border-forest-green/50"}`}>
              {f.acceptedTerms && <Check size={12} className="text-white" aria-hidden="true" />}
            </div>
          </div>
          <span className="font-body text-[13px] text-charcoal leading-snug">
            I have read and agree to the Terms &amp; Conditions and Responsible Lending Policy.
          </span>
        </label>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ApplicationForm() {
  const [form, setForm] = useState<FormData>(initial);
  const [currentStep, setCurrentStep] = useState(0);
  const [showError, setShowError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    if (topRef.current) {
      const y = topRef.current.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const set = (key: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setShowError(false);
  };

  const canProceed = () =>
    requiredByStep[currentStep].every((field) => {
      const val = form[field];
      return typeof val === "boolean" ? val : String(val).trim().length > 0;
    });

  const next = () => {
    if (!canProceed()) { setShowError(true); return; }
    setShowError(false);
    setCurrentStep((s) => s + 1);
    scrollToTop();
  };

  const prev = () => {
    setShowError(false);
    setCurrentStep((s) => s - 1);
    scrollToTop();
  };

  const submit = () => {
    if (!canProceed()) { setShowError(true); return; }
    setSubmitted(true);
    scrollToTop();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center py-16 px-6">
        <div className="w-16 h-16 rounded-full bg-forest-green/10 flex items-center justify-center mb-6">
          <CheckCircle2 size={32} className="text-forest-green" aria-hidden="true" />
        </div>
        <h2 className="font-heading text-[30px] font-bold text-charcoal mb-3">Application Submitted!</h2>
        <p className="font-body text-[15px] text-sage leading-[1.7] max-w-sm mb-8">
          Thank you, {form.firstName}. Our team will review your application and be in touch within 24 hours.
        </p>
        <div className="h-[3px] w-12 rounded-full bg-gradient-to-r from-gold to-gold/30" aria-hidden="true" />
      </div>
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

      {/* Step content */}
      <div className="mb-8">
        {currentStep === 0 && <PersonalStep f={form} set={set} />}
        {currentStep === 1 && <LicenseAddressStep f={form} set={set} />}
        {currentStep === 2 && <EmploymentStep f={form} set={set} />}
        {currentStep === 3 && (
          <ReviewStep
            f={form}
            onAccept={(v) => { setForm((f) => ({ ...f, acceptedTerms: v })); setShowError(false); }}
          />
        )}
      </div>

      {/* Error message */}
      {showError && (
        <p className="font-body text-[13px] text-red-500 mb-4 flex items-center gap-1.5">
          <span aria-hidden="true">⚠</span> Please fill in all required fields before continuing.
        </p>
      )}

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
            className="inline-flex items-center gap-2 font-body text-[14px] font-semibold text-midnight bg-gold px-6 py-3 rounded-md hover:brightness-110 transition-[filter] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 group shadow-[0_4px_16px_rgba(201,162,39,0.30)]"
          >
            Submit Application
            <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform duration-200" />
          </button>
        )}
      </div>

      <p className="font-body text-[12px] text-sage mt-4 text-center">
        *Fields marked with <span className="text-gold">*</span> are required. Your information is kept strictly confidential.
      </p>
    </div>
  );
}
