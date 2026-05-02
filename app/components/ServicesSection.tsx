import Image from "next/image";
import Link from "next/link";
import { Car, Wallet, ShieldCheck, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Car Finance",
    description:
      "Get behind the wheel today with 0 deposit car finance options tailored to fit your budget perfectly.",
    icon: Car,
    href: "/car-finance",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=700&h=480&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Happy family with new car keys at a dealership",
  },
  {
    title: "Personal Loans",
    description:
      "Secure personal loans with quick approvals and flexible repayment terms designed for your needs.",
    icon: Wallet,
    href: "/personal-loans",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&h=480&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Person reviewing loan options on a laptop",
  },
  {
    title: "Insurance",
    description:
      "Enjoy peace of mind with comprehensive insurance solutions at competitive rates for every driver.",
    icon: ShieldCheck,
    href: "/insurance",
    image:
      "https://images.unsplash.com/photo-1560472355-536de3962603?w=700&h=480&fit=crop&crop=center&auto=format&q=80",
    imageAlt: "Couple reviewing insurance documents with an advisor",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-frost py-20 lg:py-28 overflow-hidden">
      {/* Subtle geometric background pattern */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='92' viewBox='0 0 80 92'%3E%3Cpolygon fill='none' stroke='%231B4D2E' stroke-width='1.5' points='40 1 79 23 79 69 40 91 1 69 1 23'/%3E%3C/svg%3E")`,
          backgroundSize: "80px 92px",
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <Car size={15} className="text-gold" />
            <span className="font-body text-[11px] font-semibold text-gold tracking-[0.1em] uppercase">
              Our Services
            </span>
          </div>
          <h2 className="font-heading text-[36px] lg:text-[48px] font-bold text-charcoal leading-[1.1] tracking-[-0.01em] max-w-xl">
            Comprehensive Finance Solutions
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group flex flex-col rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(27,77,46,0.07)] hover:shadow-[0_12px_40px_rgba(27,77,46,0.14)] transition-shadow duration-300 bg-white"
              >
                {/* Photo */}
                <div className="relative h-[240px] lg:h-[260px] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 400px"
                  />
                  {/* Green tint overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-green/25 via-transparent to-transparent" />
                </div>

                {/* Content panel — sits flush under photo */}
                <div className="flex flex-col flex-1 p-6">
                  {/* Title */}
                  <h3 className="font-heading text-[22px] font-bold text-charcoal mb-4">
                    {service.title}
                  </h3>

                  {/* Icon + description row */}
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-forest-green/8 flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-forest-green" />
                    </div>
                    <p className="font-body text-[14px] text-sage leading-[1.65]">
                      {service.description}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-mist mb-5 mt-auto" />

                  {/* Learn more link */}
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-forest-green hover:text-emerald-green transition-colors duration-150 group/link"
                  >
                    Learn More
                    <ArrowRight
                      size={14}
                      className="group-hover/link:translate-x-0.5 transition-transform duration-150"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
