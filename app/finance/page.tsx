import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ApplicationForm from "./ApplicationForm";
import {
  Car, Home, Globe, Banknote, Briefcase,
  Clock, ShieldCheck, Users, BadgeCheck, Lock,
  Phone, Mail, CheckCircle2,
} from "lucide-react";

const eligibility = [
  { icon: Car,      title: "All Licence Types",     desc: "Learner · Restricted · Full · Overseas" },
  { icon: Home,     title: "Residents & Citizens",  desc: "NZ Citizens · Permanent Residents · Visa Holders" },
  { icon: Globe,    title: "All Visa Categories",   desc: "Work · Refugee · Student · Partner Visa" },
  { icon: Banknote, title: "All Income Groups",     desc: "Including Govt. Beneficiaries" },
  { icon: Briefcase,title: "All Job Categories",    desc: "Full Time · Part Time · Casual · Self-Employed" },
];

const whyWinstone = [
  { icon: Clock,      text: "Decisions within 24 hours" },
  { icon: BadgeCheck, text: "0% deposit options available" },
  { icon: Users,      text: "100% NZ based team" },
  { icon: ShieldCheck,text: "No hidden fees, ever" },
];

const security = [
  "256-bit SSL encrypted",
  "Your data stays private",
  "No credit check to apply",
];

export default function FinancePage() {
  return (
    <>
      <Navbar />

      <main className="pt-[68px]">

        {/* ── Split hero ── */}
        <section className="relative bg-gradient-to-br from-frost via-frost to-white overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-16 lg:py-20">

            {/* Left — content */}
            <div>
              <div className="inline-flex items-center gap-2 mb-5">
                <span className="w-6 h-[2px] rounded-full bg-gold" aria-hidden="true" />
                <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
                  Finance Application
                </span>
                <span className="w-6 h-[2px] rounded-full bg-gold" aria-hidden="true" />
              </div>

              <h1 className="text-balance font-heading text-[36px] lg:text-[50px] font-bold text-charcoal leading-[1.08] tracking-[-0.01em] mb-5">
                Your Finance Journey{" "}
                <span className="relative inline-block text-forest-green">
                  Starts Here
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-0 right-0 h-[3px] rounded-full"
                    style={{ background: "linear-gradient(90deg, #C9A227 0%, #e8bc3a 100%)" }}
                  />
                </span>
              </h1>

              <p className="font-body text-[16px] text-sage leading-[1.72] max-w-[460px] mb-8">
                Complete our simple application in under 5 minutes. Most decisions come back within 24 hours — no long waits, no jargon.
              </p>

              {/* Trust pills */}
              <div className="flex flex-wrap gap-2.5">
                {[
                  { icon: Clock, label: "24hr Decision" },
                  { icon: ShieldCheck, label: "No Hidden Fees" },
                  { icon: Users, label: "100% NZ Based" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2 bg-white border border-mist rounded-full px-4 py-2 shadow-sm"
                  >
                    <Icon size={13} className="text-forest-green" aria-hidden="true" />
                    <span className="font-body text-[12px] font-semibold text-charcoal">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — photo card */}
            <div className="relative hidden lg:block">
              {/* Gold accent ring behind */}
              <div className="absolute top-4 left-4 right-0 bottom-0 rounded-2xl border-2 border-gold/20" aria-hidden="true" />

              {/* Photo */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-[0_20px_56px_rgba(27,77,46,0.16)]">
                <Image
                  src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop&crop=center&auto=format&q=80"
                  alt="Customer receiving car keys after finance approval"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-green/30 via-transparent to-transparent" aria-hidden="true" />
              </div>

              {/* Floating stat card */}
              <div className="absolute -bottom-5 -left-6 z-10 bg-white rounded-xl shadow-[0_8px_32px_rgba(27,77,46,0.14)] p-4 border border-mist/60 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-forest-green/10 flex items-center justify-center shrink-0" aria-hidden="true">
                  <CheckCircle2 size={20} className="text-forest-green" />
                </div>
                <div>
                  <div className="font-heading text-[22px] font-bold text-forest-green leading-none">24hrs</div>
                  <div className="font-body text-[11px] text-sage mt-0.5">Average approval time</div>
                </div>
                <div className="ml-1 h-8 w-px bg-mist" aria-hidden="true" />
                <div>
                  <div className="font-heading text-[22px] font-bold text-charcoal leading-none">1,500<span className="text-gold">+</span></div>
                  <div className="font-body text-[11px] text-sage mt-0.5">Kiwis financed</div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative rings */}
          <div aria-hidden="true" className="absolute -left-16 top-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-forest-green/[0.05] pointer-events-none" />
        </section>

        {/* ── Who can apply ── */}
        <section className="bg-white py-10 border-y border-mist">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
            <p className="text-center font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase mb-5">
              We welcome applications from
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {eligibility.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex flex-col items-center text-center p-4 rounded-xl border border-mist bg-frost hover:border-forest-green/25 hover:bg-forest-green/[0.025] transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-forest-green/8 flex items-center justify-center mb-3" aria-hidden="true">
                    <Icon size={18} className="text-forest-green" />
                  </div>
                  <div className="font-body text-[13px] font-semibold text-charcoal mb-1">{title}</div>
                  <div className="font-body text-[11px] text-sage leading-snug">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Form + Sidebar ── */}
        <section className="bg-frost py-16 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_300px] gap-6 lg:gap-8 items-start">

              {/* Form card */}
              <div className="bg-white rounded-2xl shadow-[0_8px_48px_rgba(27,77,46,0.10)] border border-mist/60 overflow-hidden">
                {/* Card header */}
                <div className="px-6 sm:px-8 lg:px-10 py-6 border-b border-mist bg-gradient-to-r from-forest-green to-emerald-green">
                  <h2 className="font-heading text-[22px] font-bold text-warm-white mb-0.5">
                    Submit Your Details
                  </h2>
                  <p className="font-body text-[13px] text-warm-white/65">
                    All information is encrypted and kept strictly confidential.
                  </p>
                </div>
                <div className="p-6 sm:p-8 lg:p-10">
                  <ApplicationForm />
                </div>
              </div>

              {/* Sticky sidebar */}
              <aside className="lg:sticky lg:top-[84px] flex flex-col gap-4">

                {/* Security card */}
                <div className="rounded-2xl bg-forest-green p-6">
                  <div className="flex items-center gap-2.5 mb-5">
                    <div className="w-8 h-8 rounded-lg bg-gold/15 flex items-center justify-center shrink-0" aria-hidden="true">
                      <Lock size={15} className="text-gold" />
                    </div>
                    <span className="font-body text-[14px] font-semibold text-warm-white">Secure Application</span>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {security.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <CheckCircle2 size={13} className="text-gold shrink-0" aria-hidden="true" />
                        <span className="font-body text-[13px] text-warm-white/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Why Winstone */}
                <div className="rounded-2xl bg-white border border-mist p-6">
                  <h3 className="font-heading text-[16px] font-bold text-charcoal mb-4">Why Winstone?</h3>
                  <ul className="flex flex-col gap-3.5">
                    {whyWinstone.map(({ icon: Icon, text }) => (
                      <li key={text} className="flex items-start gap-2.5">
                        <div className="w-6 h-6 rounded-md bg-forest-green/8 flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                          <Icon size={13} className="text-forest-green" />
                        </div>
                        <span className="font-body text-[13px] text-sage leading-snug">{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact */}
                <div className="rounded-2xl bg-frost border border-mist p-6">
                  <h3 className="font-body text-[13px] font-semibold text-charcoal mb-4">Need help?</h3>
                  <div className="flex flex-col gap-3">
                    <a
                      href="tel:0800946786"
                      className="flex items-center gap-2.5 group focus-visible:outline-none"
                    >
                      <Phone size={14} className="text-forest-green shrink-0" aria-hidden="true" />
                      <span className="font-body text-[14px] font-semibold text-charcoal group-hover:text-forest-green transition-colors duration-150">
                        0800 946 786
                      </span>
                    </a>
                    <a
                      href="mailto:info@winstonefinance.co.nz"
                      className="flex items-center gap-2.5 group focus-visible:outline-none"
                    >
                      <Mail size={14} className="text-forest-green shrink-0" aria-hidden="true" />
                      <span className="font-body text-[13px] text-sage group-hover:text-charcoal transition-colors duration-150 break-all">
                        info@winstonefinance.co.nz
                      </span>
                    </a>
                    <div className="flex items-center gap-2.5">
                      <Clock size={14} className="text-forest-green shrink-0" aria-hidden="true" />
                      <span className="font-body text-[13px] text-sage">Mon–Fri, 8am–6pm</span>
                    </div>
                  </div>
                </div>

              </aside>
            </div>

            <p className="text-center font-body text-[12px] text-sage mt-8">
              *Terms &amp; Conditions and Lending Criteria apply. Winstone Finance Ltd is a Registered Financial Service Provider.
            </p>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
