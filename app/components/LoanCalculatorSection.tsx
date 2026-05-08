"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { DollarSign, Percent, Calendar, CreditCard, ArrowRight, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const ease = [0.25, 0.46, 0.45, 0.94] as const;
const viewport = { once: true, amount: 0.15 } as const;

function trackStyle(value: number, min: number, max: number) {
  const pct = ((value - min) / (max - min)) * 100;
  return {
    background: `linear-gradient(to right, #C9A227 0%, #C9A227 ${pct}%, #E0E8E2 ${pct}%, #E0E8E2 100%)`,
  };
}

function formatCurrency(n: number) {
  return n.toLocaleString("en-NZ", { style: "currency", currency: "NZD", maximumFractionDigits: 0 });
}

function formatDecimal(n: number) {
  return n.toLocaleString("en-NZ", { style: "currency", currency: "NZD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

interface SliderCardProps {
  icon: React.ReactNode;
  label: string;
  displayValue: string;
  hint: string;
  min: number;
  max: number;
  step: number;
  value: number;
  minLabel: string;
  maxLabel: string;
  onChange: (v: number) => void;
}

function SliderCard({ icon, label, displayValue, hint, min, max, step, value, minLabel, maxLabel, onChange }: SliderCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-mist p-6 shadow-[0_2px_16px_rgba(27,77,46,0.05)]">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center shrink-0" aria-hidden="true">
          {icon}
        </div>
        <div>
          <div className="font-body text-[13px] font-semibold text-sage">{label}</div>
          <div className="font-heading text-[22px] font-bold text-forest-green leading-tight">{displayValue}</div>
        </div>
      </div>

      <div className="mt-5">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={label}
          className="w-full h-2 rounded-full appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-5
            [&::-webkit-slider-thumb]:h-5
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-white
            [&::-webkit-slider-thumb]:border-2
            [&::-webkit-slider-thumb]:border-gold
            [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(201,162,39,0.45)]
            [&::-webkit-slider-thumb]:cursor-grab
            [&::-webkit-slider-thumb:active]:cursor-grabbing
            [&::-moz-range-thumb]:w-5
            [&::-moz-range-thumb]:h-5
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:bg-white
            [&::-moz-range-thumb]:border-2
            [&::-moz-range-thumb]:border-gold
            [&::-moz-range-thumb]:shadow-[0_2px_8px_rgba(201,162,39,0.45)]
            [&::-moz-range-thumb]:cursor-grab"
          style={trackStyle(value, min, max)}
        />
        <div className="flex justify-between mt-2">
          <span className="font-body text-[11px] text-sage/70">{minLabel}</span>
          <span className="font-body text-[11px] text-sage/70">{maxLabel}</span>
        </div>
      </div>

      <p className="font-body text-[12px] text-sage/60 mt-3">{hint}</p>
    </div>
  );
}

export default function LoanCalculatorSection() {
  const [loanAmount, setLoanAmount] = useState(22000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTerm, setLoanTerm] = useState(48);

  const { monthly, fortnightly, weekly, totalRepayment, totalInterest } = useMemo(() => {
    const r = interestRate / 100 / 12;
    const n = loanTerm;
    const monthly =
      r === 0
        ? loanAmount / n
        : (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const fortnightly = (monthly * 12) / 26;
    const weekly = (monthly * 12) / 52;
    const totalRepayment = monthly * n;
    const totalInterest = totalRepayment - loanAmount;
    return { monthly, fortnightly, weekly, totalRepayment, totalInterest };
  }, [loanAmount, interestRate, loanTerm]);

  return (
    <section id="calculator" className="bg-frost py-20 lg:py-28 overflow-hidden">
      {/* Subtle hex pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='92' viewBox='0 0 80 92'%3E%3Cpolygon fill='none' stroke='%231B4D2E' stroke-width='1.5' points='40 1 79 23 79 69 40 91 1 69 1 23'/%3E%3C/svg%3E")`,
          backgroundSize: "80px 92px",
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-2 lg:px-8">
        {/* Header */}
        <motion.div
          className="flex flex-col items-center text-center mb-14"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.65, ease }}
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="w-6 h-[2px] rounded-full bg-gold" aria-hidden="true" />
            <span className="font-body text-[14px] font-semibold text-gold tracking-[0.1em] uppercase">
              Loan Calculator
            </span>
            <span className="w-6 h-[2px] rounded-full bg-gold" aria-hidden="true" />
          </div>
          <h2 className="text-balance font-heading text-[34px] lg:text-[46px] font-bold text-charcoal leading-[1.1] tracking-[-0.01em] max-w-lg">
            See What Your{" "}
            <span className="relative inline-block text-forest-green">
              Repayments Look Like
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 right-0 h-[3px] rounded-full"
                style={{ background: "linear-gradient(90deg, #C9A227 0%, #e8bc3a 100%)" }}
              />
            </span>
          </h2>
          <p className="font-body text-[16px] text-sage mt-4 max-w-md leading-[1.65]">
            Adjust the sliders to estimate your weekly, fortnightly, or monthly payments — no credit check required.
          </p>
        </motion.div>

        {/* Calculator grid */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">

          {/* Left — sliders */}
          <motion.div
            className="flex flex-col gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          >
            <motion.div
              variants={{ hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}
            >
              <SliderCard
                icon={<DollarSign size={18} className="text-gold" aria-hidden="true" />}
                label="Loan Amount"
                displayValue={formatCurrency(loanAmount)}
                hint="Specify the total amount you want to borrow."
                min={1000}
                max={50000}
                step={500}
                value={loanAmount}
                minLabel="$1,000"
                maxLabel="$50,000"
                onChange={setLoanAmount}
              />
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}
            >
              <SliderCard
                icon={<Percent size={18} className="text-gold" aria-hidden="true" />}
                label="Interest Rate"
                displayValue={`${interestRate.toFixed(1)}%`}
                hint="Annual interest rate for the loan."
                min={1}
                max={25}
                step={0.5}
                value={interestRate}
                minLabel="1%"
                maxLabel="25%"
                onChange={setInterestRate}
              />
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}
            >
              <SliderCard
                icon={<Calendar size={18} className="text-gold" aria-hidden="true" />}
                label="Loan Term"
                displayValue={`${loanTerm} months`}
                hint="The duration of the loan in months."
                min={12}
                max={84}
                step={6}
                value={loanTerm}
                minLabel="12 months"
                maxLabel="84 months"
                onChange={setLoanTerm}
              />
            </motion.div>
          </motion.div>

          {/* Right — results */}
          <motion.div
            className="flex flex-col gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } }}
          >
            {/* Monthly — hero card */}
            <motion.div
              variants={{ hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}
              className="bg-gradient-to-r from-forest-green to-emerald-green rounded-2xl p-6 flex items-center justify-between shadow-[0_8px_32px_rgba(27,77,46,0.22)]"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0" aria-hidden="true">
                  <CreditCard size={20} className="text-gold" />
                </div>
                <div>
                  <div className="font-body text-[13px] font-semibold text-warm-white">Monthly Payment</div>
                  <div className="font-body text-[11px] text-warm-white/55 mt-0.5">Estimated monthly payment for your loan.</div>
                </div>
              </div>
              <div className="font-heading text-[32px] font-bold text-gold leading-none shrink-0">
                {formatDecimal(monthly)}
              </div>
            </motion.div>

            {/* Fortnightly */}
            <motion.div
              variants={{ hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}
              className="bg-white rounded-2xl border border-mist p-5 flex items-center justify-between shadow-[0_2px_16px_rgba(27,77,46,0.05)]"
            >
              <div>
                <div className="font-body text-[14px] font-semibold text-charcoal">Fortnightly Instalment</div>
                <div className="font-body text-[12px] text-sage mt-0.5">
                  Total repayment: {formatCurrency(Math.round(totalRepayment))}
                </div>
              </div>
              <div className="font-heading text-[26px] font-bold text-forest-green leading-none">
                {formatDecimal(fortnightly)}
              </div>
            </motion.div>

            {/* Weekly */}
            <motion.div
              variants={{ hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease } } }}
              className="bg-white rounded-2xl border border-mist p-5 flex items-center justify-between shadow-[0_2px_16px_rgba(27,77,46,0.05)]"
            >
              <div>
                <div className="font-body text-[14px] font-semibold text-charcoal">Weekly Instalment</div>
                <div className="font-body text-[12px] text-sage mt-0.5">
                  Total repayment: {formatCurrency(Math.round(totalRepayment))}
                </div>
              </div>
              <div className="font-heading text-[26px] font-bold text-forest-green leading-none">
                {formatDecimal(weekly)}
              </div>
            </motion.div>

            {/* Summary card */}
            <motion.div
              variants={{ hidden: { opacity: 0, x: 32, scale: 0.97 }, visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.6, ease } } }}
              className="bg-frost rounded-2xl border border-mist p-6 shadow-[0_2px_16px_rgba(27,77,46,0.05)]"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-forest-green/10 flex items-center justify-center shrink-0" aria-hidden="true">
                  <TrendingUp size={18} className="text-forest-green" />
                </div>
                <div className="font-body text-[14px] font-semibold text-charcoal">Loan Summary</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="font-body text-[12px] text-sage mb-1">Total Repayment</div>
                  <div className="font-heading text-[22px] font-bold text-charcoal">{formatCurrency(Math.round(totalRepayment))}</div>
                  <div className="font-body text-[11px] text-sage/70 mt-0.5">Total amount payable over the loan period.</div>
                </div>
                <div>
                  <div className="font-body text-[12px] text-sage mb-1">Total Interest</div>
                  <div className="font-heading text-[22px] font-bold text-gold">{formatCurrency(Math.round(totalInterest))}</div>
                  <div className="font-body text-[11px] text-sage/70 mt-0.5">Total interest payable over the loan period.</div>
                </div>
              </div>
              <div className="mt-5 h-px bg-mist" aria-hidden="true" />
              <div className="mt-4 h-2 rounded-full bg-mist overflow-hidden" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-forest-green to-emerald-green transition-all duration-500"
                  style={{ width: `${Math.round((loanAmount / totalRepayment) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="font-body text-[10px] text-sage/60">Principal {Math.round((loanAmount / totalRepayment) * 100)}%</span>
                <span className="font-body text-[10px] text-sage/60">Interest {Math.round((totalInterest / totalRepayment) * 100)}%</span>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
            >
              <Link
                href="/finance"
                className="w-full inline-flex items-center justify-center gap-2 font-body text-[15px] font-semibold bg-gold text-midnight px-7 py-[14px] rounded-md hover:brightness-110 transition-[filter] duration-200 group shadow-[0_4px_20px_rgba(201,162,39,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                Apply Now — It&apos;s Free
                <ArrowRight size={16} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform duration-200" />
              </Link>
              <p className="font-body text-[13px] text-sage/70 text-center mt-3">
                *Indicative only. Actual rates and repayments depend on your credit profile and applicable lending criteria.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
