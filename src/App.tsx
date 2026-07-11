import { ComponentType, FormEvent, ReactNode, useMemo, useState } from "react";

type FieldName = "pickup" | "dropoff" | "date" | "time" | "passengers";

type TripForm = Record<FieldName, string>;

const services = [
  {
    title: "Local Rides",
    description: "Comfortable rides around your city.",
    tag: "For Everyone",
    image: "/images/premium-car.png",
  },
  {
    title: "Delivery Service",
    description: "Packages and belongings delivered safely.",
    tag: "Packages & Goods",
    image: "/images/delivery.png",
  },
  {
    title: "Airport Transfers",
    description: "Reliable airport pick-ups and drop-offs.",
    tag: "Personal & Group",
    image: "/images/airport.png",
  },
];

const features = [
  {
    title: "Safe & Insured",
    description: "All rides are insured and our vehicles are inspected regularly.",
    time: "09:00",
    icon: ShieldIcon,
  },
  {
    title: "Clean & Comfortable",
    description: "Well-maintained vehicles for a pleasant ride.",
    time: "11:00",
    icon: VehicleIcon,
  },
  {
    title: "On-Time Guarantee",
    description: "We value your time and always arrive when promised.",
    time: "01:00",
    icon: ClockIcon,
  },
];

function App() {
  return (
    <main className="bg-white text-neutral-950">
      <Header />
      <div className="mx-auto min-h-screen w-full max-w-md bg-white sm:max-w-5xl">
        <Hero />
        <BookingForm />
        <Services />
        <Safety />
        <WhyBook />
        <Footer />
      </div>
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[62px] max-w-md items-center justify-between px-5 sm:max-w-5xl sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-md bg-black text-white">
            <LogoMark />
          </div>
          <div className="leading-none">
            <p className="text-[13px] font-black uppercase tracking-[0.02em]">Safe Route</p>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.06em] text-neutral-700">
              Transportation
            </p>
          </div>
        </div>
        <button aria-label="Open menu" className="grid h-9 w-9 place-items-center rounded-md text-black">
          <MenuIcon />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-4 sm:grid sm:min-h-[430px] sm:grid-cols-[0.78fr_1.22fr] sm:items-center sm:gap-6 sm:px-6 sm:pb-8 sm:pt-10 lg:px-8">
      <HeroBackdrop />
      <div className="relative z-10 max-w-[225px] sm:max-w-[430px]">
        <h1 className="text-[32px] font-extrabold leading-[0.94] tracking-normal min-[390px]:text-[34px] sm:text-5xl sm:leading-[0.95] md:text-6xl">
          <span className="block whitespace-nowrap">Reliable Rides.</span>
          <span className="hidden whitespace-nowrap min-[420px]:block">Every Mile,</span>
          <span className="block whitespace-nowrap">Every Time.</span>
        </h1>
        <p className="mt-3 max-w-[210px] text-[13px] font-semibold leading-[1.35] text-neutral-700 sm:mt-5 sm:max-w-xs sm:text-base">
          On-time transportation you can trust.
        </p>
        <button className="mt-3 rounded bg-black px-4 py-2.5 text-[13px] font-extrabold text-white shadow-sm sm:mb-0 sm:mt-6 sm:px-6 sm:py-3 sm:text-sm">
          Book a Ride
        </button>
      </div>
      <div className="relative mt-1 flex h-[156px] justify-end sm:mt-0 sm:h-[390px]">
        <div className="absolute bottom-2 right-[-20px] h-[124px] w-[230px] rounded-[50%] bg-neutral-100/70 shadow-[0_0_32px_rgba(0,0,0,0.045)] sm:bottom-6 sm:right-[-48px] sm:h-[315px] sm:w-[540px]" />
        <div className="absolute bottom-1 right-[-26px] h-[132px] w-[244px] rounded-[50%] border-4 border-white/75 sm:bottom-4 sm:right-[-56px] sm:h-[330px] sm:w-[560px] sm:border-[6px]" />
        <CitySkyline className="absolute bottom-7 right-[-20px] z-0 h-[78px] w-[222px] text-neutral-950 opacity-[0.065] sm:bottom-16 sm:right-6 sm:h-[178px] sm:w-[500px]" />
        <TravelPath />
        <Pin className="absolute right-6 top-4 z-20 scale-75 sm:right-14 sm:top-7 sm:scale-100" />
        <Pin className="absolute left-5 top-[34px] z-20 scale-75 sm:left-8 sm:top-[132px] sm:scale-100" />
        <PinRing className="absolute right-5 top-[38px] z-10 scale-75 sm:right-14 sm:top-[66px] sm:scale-100" />
        <PinRing className="absolute left-4 top-[64px] z-10 scale-75 sm:left-8 sm:top-[180px] sm:scale-100" />
        <img
          src="/images/van.png"
          alt="Transportation van"
          className="relative z-10 h-full w-[82%] max-w-[315px] object-contain object-bottom drop-shadow-[0_14px_18px_rgba(0,0,0,0.14)] sm:w-[108%] sm:max-w-none sm:drop-shadow-[0_20px_24px_rgba(0,0,0,0.18)]"
          loading="eager"
        />
      </div>
    </section>
  );
}

function BookingForm() {
  const [form, setForm] = useState<TripForm>({
    pickup: "123 Main St, Los Angeles, CA",
    dropoff: "LAX Airport, Los Angeles, CA",
    date: "2025-05-20",
    time: "10:00",
    passengers: "2 Passengers",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldName, boolean>>>({});

  const fields = useMemo(
    () => [
      { name: "pickup" as const, label: "Pickup Location", icon: LocationIcon, type: "text" },
      { name: "dropoff" as const, label: "Drop-off Location", icon: LocationIcon, type: "text" },
      { name: "date" as const, label: "Date", icon: CalendarIcon, type: "date" },
      { name: "time" as const, label: "Time", icon: ClockIcon, type: "time" },
      { name: "passengers" as const, label: "Passengers", icon: PeopleIcon, type: "text" },
    ],
    [],
  );

  function update(name: FieldName, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: false }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = fields.reduce<Partial<Record<FieldName, boolean>>>((acc, field) => {
      if (!form[field.name].trim()) acc[field.name] = true;
      return acc;
    }, {});

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    localStorage.setItem("safeRouteTrip", JSON.stringify(form));
    window.location.href = "/questionnaire";
  }

  return (
    <section className="relative z-10 -mt-8 px-4 sm:mt-0 sm:px-6 lg:px-8">
      <form
        onSubmit={submit}
        className="relative overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_78%_22%,rgba(255,255,255,0.08),transparent_28%),linear-gradient(135deg,#050505_0%,#111_55%,#050505_100%)] p-3.5 text-white shadow-soft sm:p-6"
      >
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[34%] opacity-80 sm:block">
          <BookingMap />
        </div>
        <div className="relative z-10 sm:grid sm:grid-cols-[1fr_0.38fr] sm:gap-8">
          <div>
            <div className="mb-3 sm:mb-4">
              <h2 className="text-[22px] font-extrabold leading-none tracking-normal sm:text-3xl">
                Book Your Trip
              </h2>
              <div className="ml-[136px] mt-1.5 h-0.5 w-7 bg-white/80 sm:ml-[184px] sm:mt-2 sm:w-8" />
            </div>
            <div className="space-y-2.5 sm:space-y-3">
              <BookingField field={fields[0]} value={form.pickup} error={errors.pickup} onChange={update} />
              <BookingField field={fields[1]} value={form.dropoff} error={errors.dropoff} onChange={update} />
              <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-3">
                <BookingField field={fields[2]} value={form.date} error={errors.date} onChange={update} />
                <BookingField field={fields[3]} value={form.time} error={errors.time} onChange={update} />
              </div>
              <BookingField field={fields[4]} value={form.passengers} error={errors.passengers} onChange={update} />
            </div>
            <button className="mt-3.5 flex h-10 w-full items-center justify-center gap-3 rounded-md bg-white text-[13px] font-extrabold text-black sm:mt-5 sm:h-12 sm:gap-4 sm:text-sm">
              Continue
              <ArrowIcon />
            </button>
          </div>
          <div className="hidden sm:block" aria-hidden="true" />
        </div>
      </form>
    </section>
  );
}

function BookingField({
  field,
  value,
  error,
  onChange,
}: {
  field: { name: FieldName; label: string; icon: ComponentType; type: string };
  value: string;
  error?: boolean;
  onChange: (name: FieldName, value: string) => void;
}) {
  const Icon = field.icon;
  return (
    <label className="block min-w-0">
      <span className="mb-1 flex items-center gap-1.5 text-[10px] font-bold leading-none text-white/90 sm:mb-1.5 sm:gap-2 sm:text-xs">
        <Icon />
        {field.label}
      </span>
      <input
        value={value}
        onChange={(event) => onChange(field.name, event.target.value)}
        type={field.type}
        aria-invalid={error || undefined}
        className="h-9 w-full min-w-0 rounded-md border border-white/10 bg-white/[0.065] px-3 text-[12px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] outline-none ring-white/20 placeholder:text-neutral-500 focus:ring-2 sm:h-11 sm:rounded-lg sm:px-4 sm:text-sm"
      />
    </label>
  );
}

function BookingMap() {
  return (
    <svg viewBox="0 0 320 360" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="dot-grid" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="white" opacity="0.42" />
        </pattern>
      </defs>
      <path d="M56 72c24-24 56-34 92-27 34 7 48 29 77 37 21 6 35 1 51-7v84c-22 14-43 18-66 10-32-11-44-39-81-41-28-2-49 10-73 28V72Z" fill="url(#dot-grid)" opacity="0.42" />
      <path d="M26 176c28-12 57-13 86-2 32 12 50 36 88 36 34 0 56-18 84-31v92c-24 17-55 27-88 20-37-8-53-35-88-37-28-2-55 11-82 29V176Z" fill="url(#dot-grid)" opacity="0.34" />
      <path d="M270 60c-58 26-86 72-75 123 8 39 42 54 36 94-4 28-26 50-62 68" fill="none" stroke="white" strokeWidth="2.2" strokeDasharray="5 7" strokeLinecap="round" opacity="0.72" />
      <MapPin x={268} y={56} />
      <MapPin x={168} y={304} />
      <ellipse cx="268" cy="100" rx="30" ry="12" fill="none" stroke="white" strokeOpacity="0.18" strokeWidth="5" />
      <ellipse cx="268" cy="100" rx="17" ry="6" fill="none" stroke="white" strokeOpacity="0.32" strokeWidth="2" />
      <ellipse cx="168" cy="344" rx="30" ry="12" fill="none" stroke="white" strokeOpacity="0.18" strokeWidth="5" />
      <ellipse cx="168" cy="344" rx="17" ry="6" fill="none" stroke="white" strokeOpacity="0.32" strokeWidth="2" />
    </svg>
  );
}

function MapPin({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 16} ${y - 16})`}>
      <path d="M16 34s13-12 13-23A13 13 0 0 0 3 11c0 11 13 23 13 23Z" fill="white" />
      <circle cx="16" cy="12" r="4" fill="#050505" />
    </g>
  );
}

function Services() {
  return (
    <section className="py-8 sm:py-12">
      <div className="mb-3 flex items-center justify-between sm:mb-5">
        <h2 className="px-5 text-xl font-black sm:px-6 sm:text-3xl lg:px-8">Our Services</h2>
        <a href="#services" className="pr-5 text-xs font-extrabold text-black sm:pr-6 sm:text-sm lg:pr-8">
          View all services <span aria-hidden="true">-&gt;</span>
        </a>
      </div>
      <div id="services" className="flex snap-x gap-3 overflow-x-auto px-5 pb-3 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-6 lg:px-8">
        {services.map((service) => (
          <article key={service.title} className="min-w-[220px] snap-start rounded-lg border border-neutral-200 bg-white p-4 shadow-[0_7px_18px_rgba(0,0,0,0.07)] sm:min-w-0">
            <VehiclePanel src={service.image} />
            <h3 className="mt-4 text-base font-bold leading-tight sm:text-lg">
              {service.title}
            </h3>
            <p className="mt-2 text-sm font-semibold leading-[1.45] text-neutral-700">
              {service.description}
            </p>
            <span className="mt-4 inline-flex rounded bg-neutral-100 px-2 py-1 text-xs font-black text-neutral-800">
              {service.tag}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Safety() {
  return (
    <section className="px-5 pt-5 sm:px-6 sm:pt-12 lg:px-8">
      <div className="grid grid-cols-[138px_76px_1fr] items-center gap-2 sm:grid-cols-[minmax(240px,1fr)_128px_180px] sm:gap-4 md:grid-cols-[minmax(300px,1fr)_160px_240px] lg:grid-cols-[1fr_0.75fr_1fr]">
        <div className="min-w-0">
          <h2 className="max-w-[138px] text-lg font-black leading-[1.02] min-[380px]:text-xl sm:max-w-[240px] sm:text-3xl md:max-w-[300px] md:text-4xl lg:max-w-none lg:text-5xl">
            <span className="block whitespace-nowrap">Your safety is</span>
            <span className="inline-block whitespace-nowrap bg-black px-1.5 pb-0.5 text-white">
              our promise
            </span>
          </h2>
          <p className="mt-3 max-w-[108px] text-[8.5px] font-semibold leading-[1.35] text-neutral-700 min-[380px]:text-[9px] sm:max-w-sm sm:text-base">
            We follow strict safety standards to ensure a secure and comfortable journey.
          </p>
        </div>
        <div className="relative mx-auto grid aspect-square w-full max-w-[76px] place-items-center rounded-full border border-neutral-300 sm:max-w-[128px] md:max-w-[160px] lg:max-w-[180px]">
          <div className="absolute inset-2 rounded-full border border-dashed border-neutral-500" />
          <p className="absolute top-2 text-center text-[6px] font-black uppercase tracking-[0.08em] sm:top-3 sm:text-xs">
            Your Safety
          </p>
          <img src="/images/shield.png" alt="" className="relative z-10 h-[58%] w-[58%] object-contain" loading="lazy" />
          <p className="absolute bottom-2 text-center text-[5.5px] font-black uppercase tracking-[0.08em] sm:bottom-3 sm:text-xs">
            Our Priority
          </p>
        </div>
        <div className="relative flex justify-end overflow-hidden">
          <div className="absolute bottom-0 right-0 h-24 w-24 rounded-full bg-neutral-100 sm:right-1 sm:h-40 sm:w-40 md:h-52 md:w-52 lg:h-60 lg:w-60" />
          <img
            src="/images/employee.png"
            alt="Smiling professional transportation employee"
            className="relative z-10 h-32 w-full object-contain object-bottom sm:h-52 md:h-72 lg:h-[340px]"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function WhyBook() {
  return (
    <section className="px-5 pb-8 pt-3 sm:px-6 sm:pb-12 sm:pt-8 lg:px-8">
      <h2 className="text-center text-lg font-black sm:text-3xl">
        Why Book With Us <span aria-hidden="true">-&gt;</span>
      </h2>
      <div className="mt-4 grid grid-cols-[0.78fr_1.22fr] gap-3 sm:grid-cols-[0.9fr_1.1fr] sm:gap-5">
        <article className="rounded-lg border border-neutral-200 bg-white p-3 shadow-[0_7px_18px_rgba(0,0,0,0.07)] sm:p-5">
          <VehiclePanel src="/images/premium-car.png" compact />
          <h3 className="mt-3 text-xs font-black leading-tight sm:text-lg">Professional Drivers</h3>
          <p className="mt-1 text-[10px] font-semibold leading-[1.35] text-neutral-700 sm:text-sm">
            Background-checked, trained and committed to your safety.
          </p>
        </article>

        <div className="space-y-2 rounded-lg border border-neutral-200 bg-white p-2.5 shadow-[0_7px_18px_rgba(0,0,0,0.07)] sm:p-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="grid grid-cols-[38px_1fr_auto] items-start gap-3 border-b border-neutral-100 pb-2 last:border-b-0 last:pb-0 sm:grid-cols-[56px_1fr_auto] sm:gap-4 sm:pb-4">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-neutral-100 text-black sm:h-12 sm:w-12">
                  <Icon />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs font-black leading-tight sm:text-base">{feature.title}</h3>
                  <p className="mt-1 text-[9px] font-semibold leading-[1.35] text-neutral-600 sm:text-sm">
                    {feature.description}
                  </p>
                </div>
                <span className="text-[8px] font-bold text-neutral-500 sm:text-xs">{feature.time}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const steps = [
    ["1", "Submit", "Request"],
    ["2", "We Review", "Details"],
    ["3", "We Call to", "Confirm"],
    ["4", "We Provide", "Service"],
  ];

  return (
    <footer className="px-5 pb-6 sm:px-6 lg:px-8">
      <section className="rounded-t-xl bg-white pt-5 text-center">
        <h2 className="text-base font-black sm:text-2xl">How It Works</h2>
        <div className="mt-4 grid grid-cols-4 items-start gap-2">
          {steps.map(([number, lineOne, lineTwo], index) => (
            <div key={number} className="relative">
              {index < steps.length - 1 ? (
                <div className="absolute left-[64%] top-5 h-px w-[72%] border-t border-dashed border-neutral-300" />
              ) : null}
              <div className="relative z-10 mx-auto grid h-10 w-10 place-items-center rounded-full border border-neutral-300 bg-white text-base font-black shadow-sm sm:h-12 sm:w-12">
                {number}
              </div>
              <p className="mt-2 text-[9px] font-black leading-tight sm:text-xs">{lineOne}</p>
              <p className="text-[9px] font-black leading-tight sm:text-xs">{lineTwo}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-5 max-w-xl px-3 pb-5">
          <div className="text-left text-4xl font-black leading-none text-neutral-300">“</div>
          <h3 className="-mt-3 text-lg font-black sm:text-2xl">What Our Customers Say</h3>
          <p className="mx-auto mt-2 max-w-sm text-xs font-semibold leading-relaxed text-neutral-600 sm:text-sm">
            Excellent service! They were on time, professional and made my trip stress-free.
          </p>
          <p className="mt-2 text-xs font-bold text-neutral-600">— Sarah M.</p>
          <div className="mt-3 flex justify-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-black" />
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
          </div>
        </div>
      </section>

      <section className="grid gap-4 border-y border-neutral-200 bg-neutral-50 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <h2 className="text-base font-black sm:text-xl">Need a Custom Service?</h2>
          <p className="mt-1 max-w-sm text-xs font-semibold leading-relaxed text-neutral-600 sm:text-sm">
            Contact us today and we’ll create a solution for you.
          </p>
        </div>
        <button className="h-11 rounded-md bg-black px-6 text-sm font-extrabold text-white sm:h-12">
          Contact Us
        </button>
      </section>

      <section className="rounded-b-xl bg-neutral-950 p-4 text-white sm:p-6">
        <div className="grid gap-5 sm:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-3 text-xs font-semibold text-neutral-300">
            <FooterContact icon={PhoneIcon} text="(123) 456-7890" />
            <FooterContact icon={MailIcon} text="info@saferoutetransport.com" />
            <FooterContact icon={LocationIcon} text="123 Safe Route St, Los Angeles, CA 90001" />
            <FooterContact icon={ClockIcon} text="Mon - Sat: 7:00 AM - 8:00 PM" />
            <FooterContact icon={CalendarIcon} text="Sunday: Closed" />
          </div>

          <div>
            <h3 className="text-sm font-black">Quick Links</h3>
            <nav className="mt-3 grid gap-2 text-xs font-semibold text-neutral-300">
              <a href="#about">About Us</a>
              <a href="#services">Our Services</a>
              <a href="#safety">Safety</a>
              <a href="#contact">Contact Us</a>
            </nav>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <p className="text-[10px] font-semibold text-neutral-400">
            © 2026 Safe Route Transportation. All rights reserved.
          </p>
          <div className="flex gap-3 text-white">
            <SocialIcon label="Facebook"><path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9c0-.6.4-1 1-1Z" /></SocialIcon>
            <SocialIcon label="Instagram"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /><path d="M17 7h.01" /></SocialIcon>
            <SocialIcon label="WhatsApp"><path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" /><path d="M9 8.8c.2 3 2.2 5 5.2 5.7l1.3-1.3" /></SocialIcon>
          </div>
        </div>
      </section>
    </footer>
  );
}

function FooterContact({ icon: Icon, text }: { icon: ComponentType; text: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 text-white"><Icon /></span>
      <span>{text}</span>
    </div>
  );
}

function SocialIcon({ children, label }: { children: ReactNode; label: string }) {
  return (
    <a href="#social" aria-label={label} className="grid h-7 w-7 place-items-center rounded-full border border-white/20 text-white">
      <IconSvg className="h-4 w-4">{children}</IconSvg>
    </a>
  );
}

function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#fbfbfb_100%)]" aria-hidden="true">
      <div className="absolute left-[-42px] top-0 h-44 w-28 bg-[radial-gradient(circle,rgba(0,0,0,0.08)_1.1px,transparent_1.3px)] [background-size:12px_12px] opacity-18 sm:left-0 sm:h-72 sm:w-52 sm:opacity-25" />
      <div className="absolute bottom-0 right-[-20px] h-24 w-32 bg-[radial-gradient(circle,rgba(0,0,0,0.07)_1px,transparent_1.2px)] [background-size:10px_10px] opacity-12 sm:h-44 sm:w-56 sm:opacity-20" />
      <svg viewBox="0 0 1000 520" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#000" floodOpacity="0.08" />
          </filter>
        </defs>
        <g opacity="0.14" stroke="#000" strokeWidth="1.1" fill="none">
          <path d="M570 8c94 35 168 24 256 47 82 22 133 71 174 142" />
          <path d="M596 0c91 49 171 47 254 72 79 24 126 71 162 140" />
          <path d="M642 0c82 58 158 67 238 93 72 23 116 66 150 128" />
          <path d="M714 0c68 68 136 85 205 110 58 21 95 57 122 108" />
          <path d="M560 84c52 21 96 26 143 38 58 15 101 43 132 87" />
        </g>
        <g opacity="0.11" stroke="#000" strokeWidth="1" fill="none">
          <path d="M300 332c150-35 292-41 470-8" />
          <path d="M284 362c172-36 342-38 538-4" />
          <path d="M310 392c154-24 306-23 478 2" />
          <path d="M430 298l-82 126M558 286l-36 146M704 290l42 140" />
        </g>
        <g filter="url(#soft-shadow)">
          <path d="M-175 397C-35 358 103 379 174 463c36 43 42 90 23 141h-372V397Z" fill="#111" opacity="0.08" />
          <path d="M-154 428C-42 396 78 412 132 480c29 37 31 78 14 124h-300V428Z" fill="#fff" opacity="0.88" />
          <path d="M-98 456C-22 437 58 453 101 505" stroke="#fff" strokeWidth="11" strokeDasharray="32 26" fill="none" opacity="0.96" />
          <path d="M-170 382C-26 342 118 361 198 452" stroke="#000" strokeWidth="3" fill="none" opacity="0.08" />
          <path d="M-196 430C-64 390 80 406 156 486" stroke="#000" strokeWidth="2" fill="none" opacity="0.06" />
        </g>
      </svg>
    </div>
  );
}

function VehiclePanel({ src, compact = false }: { src: string; compact?: boolean }) {
  return (
    <div className={`${compact ? "h-28 sm:h-52" : "h-32 sm:h-48"} relative overflow-hidden rounded-md bg-neutral-50`}>
      <CitySkyline className="absolute bottom-3 left-2 right-2 h-[68px] text-neutral-950 opacity-[0.055] sm:h-[104px]" />
      <div className="absolute inset-x-8 bottom-4 h-6 rounded-[50%] bg-black/[0.035] blur-sm" />
      <img
        src={src}
        alt=""
        className="relative z-10 h-full w-full object-contain object-center"
        loading="lazy"
      />
    </div>
  );
}

function CitySkyline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 180" className={className} fill="currentColor" aria-hidden="true">
      <path d="M0 160h30V96h28v64h20V64h42v96h18V112h34v48h22V78h50v82h18V46h56v114h21V102h39v58h18V70h44v90h60v20H0v-20Z" />
      <path opacity="0.45" d="M42 88h8v9h-8v-9Zm0 20h8v9h-8v-9Zm0 20h8v9h-8v-9Zm48-32h9v10h-9V96Zm18 0h9v10h-9V96Zm-18 24h9v10h-9v-10Zm18 0h9v10h-9v-10Zm104-24h10v10h-10V96Zm18 0h10v10h-10V96Zm92-28h10v11h-10V68Zm18 0h10v11h-10V68Zm-18 26h10v11h-10V94Zm18 0h10v11h-10V94Zm96 2h10v11h-10V96Zm18 0h10v11h-10V96Zm-18 26h10v11h-10v-11Zm18 0h10v11h-10v-11Z" fill="white" />
    </svg>
  );
}

function IconSvg({ children, className = "h-3 w-3" }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

function LogoMark() {
  return <IconSvg className="h-5 w-5"><path d="M12 3 5 6v5c0 4.4 2.8 7.8 7 9 4.2-1.2 7-4.6 7-9V6l-7-3Z" /><path d="m10 12 1.5 1.5L15 9" /></IconSvg>;
}
function MenuIcon() {
  return <IconSvg className="h-7 w-7"><path d="M4 7h16M4 12h16M4 17h16" /></IconSvg>;
}
function LocationIcon() {
  return <IconSvg><path d="M12 21s6-5.2 6-11a6 6 0 0 0-12 0c0 5.8 6 11 6 11Z" /><circle cx="12" cy="10" r="2" /></IconSvg>;
}
function CalendarIcon() {
  return <IconSvg><path d="M8 2v4M16 2v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" /></IconSvg>;
}
function PhoneIcon() {
  return <IconSvg><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" /></IconSvg>;
}
function MailIcon() {
  return <IconSvg><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /><path d="m22 6-10 7L2 6" /></IconSvg>;
}
function ClockIcon() {
  return <IconSvg><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></IconSvg>;
}
function PeopleIcon() {
  return <IconSvg><path d="M16 21v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></IconSvg>;
}
function PackageIcon() {
  return <IconSvg className="h-full w-full"><path d="m21 8-9-5-9 5 9 5 9-5Z" /><path d="M3 8v8l9 5 9-5V8M12 13v8" /></IconSvg>;
}
function ArrowIcon() {
  return <IconSvg className="h-4 w-4"><path d="M5 12h14M13 6l6 6-6 6" /></IconSvg>;
}
function ShieldIcon() {
  return <IconSvg className="h-5 w-5"><path d="M12 3 5 6v5c0 4.4 2.8 7.8 7 9 4.2-1.2 7-4.6 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-5" /></IconSvg>;
}
function DriverIcon() {
  return <IconSvg className="h-5 w-5"><circle cx="12" cy="7" r="4" /><path d="M5.5 21a6.5 6.5 0 0 1 13 0M8 14l4 4 4-4" /></IconSvg>;
}
function VehicleIcon() {
  return <IconSvg className="h-5 w-5"><path d="M3 13h18l-2-6H5l-2 6ZM5 13v5M19 13v5" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></IconSvg>;
}
function SupportIcon() {
  return <IconSvg className="h-5 w-5"><path d="M4 13a8 8 0 0 1 16 0M4 13v4a2 2 0 0 0 2 2h1v-8H6a2 2 0 0 0-2 2ZM20 13v4a2 2 0 0 1-2 2h-1v-8h1a2 2 0 0 1 2 2ZM14 21h-4" /></IconSvg>;
}
function Pin({ className, label }: { className: string; label?: string }) {
  return (
    <div className={`${className} text-black`}>
      <IconSvg className="h-8 w-8 drop-shadow-sm sm:h-10 sm:w-10">
        <path fill="currentColor" stroke="none" d="M12 22s7-6.3 7-13A7 7 0 0 0 5 9c0 6.7 7 13 7 13Z" />
        <circle cx="12" cy="9" r="2.6" fill="white" stroke="none" />
      </IconSvg>
      {label ? (
        <span className="absolute left-1/2 top-full hidden -translate-x-1/2 whitespace-nowrap pt-1 text-[10px] font-black text-neutral-800 sm:block">
          {label}
        </span>
      ) : null}
    </div>
  );
}
function PinRing({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 60 38" className={`${className} h-9 w-14 sm:h-10 sm:w-16`} aria-hidden="true">
      <ellipse cx="30" cy="18" rx="25" ry="11" fill="none" stroke="black" strokeOpacity="0.12" strokeWidth="4" />
      <ellipse cx="30" cy="18" rx="15" ry="6.5" fill="none" stroke="black" strokeOpacity="0.2" strokeWidth="2" />
      <path d="M30 2v27" stroke="black" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="3 3" />
    </svg>
  );
}
function TravelPath() {
  return (
    <svg viewBox="0 0 320 240" className="absolute inset-0 z-10 h-full w-full" aria-hidden="true">
      <path d="M288 34c-62 1-92 32-112 78-16 37-56 38-87 68-15 14-27 27-39 40" fill="none" stroke="black" strokeWidth="1.8" strokeDasharray="4 8" strokeLinecap="round" opacity="0.62" />
      <path d="M178 113 169 100l-1 17 10-4Z" fill="black" opacity="0.55" />
    </svg>
  );
}

export default App;
