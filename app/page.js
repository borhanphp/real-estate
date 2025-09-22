import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Commercial Real Estate | Agrabad City Center & Muntasir Howlader Tower",
  description:
    "Invest in landmark commercial properties in Chattogram and Dhaka. Explore floor plans, pricing, and availability for Agrabad City Center and Muntasir Howlader Tower.",
};

const projectDetails = [
  {
    name: "Agrabad City Center",
    location: "Chattogram",
    image: {
      src: "/images/agrabad-day.jpg",
      alt: "Agrabad City Center daytime render",
      caption: "Daytime view showcasing the double-height podium arrival.",
    },
    stats: [
      "23-storey commercial landmark",
      "CDA approved commercial land (Platinum Category)",
      "Land area: 40.68 kathas",
      "South facing",
      "Basement semi + basement + G+20 commercial floors",
      "Parking for 136 vehicles",
      "500,000+ sft total floor area",
      "5 passenger + 1 cargo elevator",
    ],
    blurb:
      "Ideal for multinational offices, corporate headquarters, banks, and premium retail outlets.",
  },
  {
    name: "Muntasir Howlader Tower",
    location: "Gulshan, Dhaka",
    image: {
      src: "/images/agrabad-night.jpg",
      alt: "Illuminated night render of a premium commercial tower",
      caption: "Nighttime facade lighting designed for maximum boulevard visibility.",
    },
    stats: [
      "30-storey iconic commercial tower",
      "Address: Gulshan Avenue, Dhaka-1212",
      "Land area: 12.07 kathas",
      "South facing",
      "6 basement + ground + 23 stories",
      "6 basement parking levels",
      "134,400 sft total floor area",
      "3 high-speed elevators",
    ],
    blurb:
      "Perfect for financial institutions, corporate offices, and high-profile establishments in Dhaka&apos;s prime business hub.",
  },
];

const investmentHighlights = [
  "Prime locations in Dhaka & Chattogram business districts",
  "Modern infrastructure with high-quality finishing",
  "Ample parking facilities for corporate needs",
  "Flexible floor spaces (5,000-20,000 sft per floor)",
  "High ROI & long-term rental demand",
];

const icons = {
  skyline: "\uD83C\uDF06",
  envelope: "\uD83D\uDCE9",
  phone: "\uD83D\uDCDE",
  sparkles: "\u2728",
  check: "\u2705",
  download: "\uD83D\uDCE5",
  location: "\uD83D\uDCCD",
  rocket: "\uD83D\uDE80",
  calendar: "\uD83D\uDCC5",
  chat: "\uD83D\uDCAC",
  growth: "\uD83C\uDF10",
  handshake: "\uD83E\uDD1D",
  building: "\uD83C\uDFE2",
  target: "🎯",
};

const quickStats = [
  {
    label: "Gross Floor Area",
    value: "634,400 sft",
    note: "Combined Dhaka & Chattogram developments",
  },
  {
    label: "Parking Capacity",
    value: "190+ bays",
    note: "Dedicated corporate parking across both towers",
  },
  {
    label: "Floor Plate Flexibility",
    value: "5K-20K sft",
    note: "Tailored layouts for HQ, retail & banking",
  },
];

const opportunityPoints = [
  {
    title: "Skyline-defining presence",
    description:
      "Command attention with architecturally bold towers positioned at the gateway of Bangladesh&apos;s busiest commercial corridors.",
    icon: icons.building,
  },
  {
    title: "Institutional-grade returns",
    description:
      "Structured for long-term capital appreciation with sustained demand from blue-chip multinational tenants.",
    icon: icons.growth,
  },
  {
    title: "Partnership-first leasing",
    description:
      "Consultative leasing teams craft bespoke occupancy strategies for banks, embassies, and enterprise occupiers.",
    icon: icons.handshake,
  },
];

const brochureLinks = [
  {
    title: "Agrabad City Center",
    description: "View day & night architecture visualizations, core plans, and amenity stack.",
  },
  {
    title: "Muntasir Howlader Tower",
    description: "Discover the Gulshan Avenue positioning, premium lobby experience, and tower specifications.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="relative isolate overflow-hidden border-b border-slate-800/60">
        <div
          className="absolute inset-0 -z-20 bg-slate-950"
          aria-hidden
        />
        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.22),_transparent_55%)]"
          aria-hidden
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-900/30 via-slate-950/80 to-slate-950" aria-hidden />
        <div
          className="absolute inset-0 -z-20 opacity-50"
          style={{
            backgroundImage: "url('/images/agrabad-day.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden
        />

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-28 pt-12 sm:px-10 lg:px-12">
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-slate-800/60 bg-slate-900/80 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-slate-300">
              <span className="text-sky-300" aria-hidden>
                {icons.target}
              </span>
              Bangladesh Landmark Assets
            </div>
            <div className="hidden items-center gap-4 text-xs font-medium text-slate-300 sm:flex">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-800/60 px-4 py-1.5">
                <span aria-hidden>{icons.phone}</span>
                +880 1855-107614
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-800/60 px-4 py-1.5">
                <span aria-hidden>{icons.envelope}</span>
                investment@landmark.com
              </span>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:items-end">
            <div className="space-y-7 text-center sm:text-left">
              <p className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1 text-sm font-semibold text-sky-200">
                <span aria-hidden>{icons.skyline}</span>
                Landmark Commercial Investments in Bangladesh
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Invest in Landmark Commercial Properties in Bangladesh
              </h1>
              <p className="text-base text-slate-200 sm:text-lg">
                Premium office and retail spaces positioned in Chattogram&apos;s Agrabad City Center and Dhaka&apos;s Gulshan Avenue. Architect-designed towers engineered for global headquarters and flagship financial institutions.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-start">
                <Link
                  href="#lead-form"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:bg-sky-300 sm:w-auto"
                >
                  <span aria-hidden>{icons.envelope}</span>
                  Get Floor Plans &amp; Pricing Today
                </Link>
                <Link
                  href="#villayouts"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300/40 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-300 hover:text-sky-200 sm:w-auto"
                >
                  <span aria-hidden>{icons.phone}</span>
                  Schedule a Consultation
                </Link>
              </div>
            </div>

            <aside className="space-y-6 rounded-3xl border border-slate-700/70 bg-slate-950/80 p-6 backdrop-blur">
              <h2 className="text-lg font-semibold text-white">
                Unlock the blueprint for Bangladesh&apos;s next prestige business address
              </h2>
              <ul className="space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="mt-1" aria-hidden>
                    {icons.check}
                  </span>
                  Detailed tower specifications &amp; structural grid layouts
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1" aria-hidden>
                    {icons.check}
                  </span>
                  Investment-grade market analysis with leasing snapshots
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1" aria-hidden>
                    {icons.check}
                  </span>
                  Concierge site visit scheduling with executive transport
                </li>
              </ul>
              <Link
                href="#lead-form"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                <span aria-hidden>{icons.calendar}</span>
                Reserve Your Executive Preview
              </Link>
            </aside>
          </div>

          <div className="grid gap-6 rounded-3xl border border-slate-800/60 bg-slate-950/80 p-6 backdrop-blur sm:grid-cols-3">
            {quickStats.map((stat) => (
              <div key={stat.label} className="space-y-2">
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                  {stat.label}
                </p>
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                <p className="text-sm text-slate-400">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="space-y-24 pb-24">
                                <section className="bg-white text-slate-900" id="projects">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-12">
            <div className="space-y-10">
              <div className="space-y-4">
                <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  About the Projects
                </h2>
                <p className="max-w-2xl text-base text-slate-600 sm:text-lg">
                  Discover two flagship developments redefining commercial real estate in Bangladesh&apos;s most coveted business districts, each crafted to deliver unmatched stature, sustainability, and operational efficiency.
                </p>
              </div>
              <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600 sm:flex-row">
                <div className="flex-1 space-y-3">
                  <p className="font-semibold uppercase tracking-[0.35em] text-slate-500">Vision</p>
                  <p>
                    The towers signal a bold new era for corporate Bangladesh. Triple-height lobby experiences, smart building systems, and curated retail emphasize prestige without compromising productivity.
                  </p>
                </div>
                <div className="hidden h-full w-px bg-slate-200/70 sm:block" aria-hidden />
                <div className="flex-1 space-y-3">
                  <p className="font-semibold uppercase tracking-[0.35em] text-slate-500">Impact</p>
                  <p>
                    Designed for global calibre tenants seeking resilient operations, iconic visibility, and long-term capital appreciation in Dhaka and Chattogram&apos;s growth corridors.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-10">
              {projectDetails.map((project, index) => {
                const textOrder = index % 2 === 0 ? "lg:order-1" : "lg:order-2";
                const imageOrder = index % 2 === 0 ? "lg:order-2" : "lg:order-1";
                return (
                  <article key={project.name} className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg shadow-slate-900/5">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
                      <div className={`flex-1 space-y-6 order-2 ${textOrder}`}>
                        <header className="space-y-2">
                          <p className="text-sm font-semibold uppercase tracking-wide text-sky-500">
                            {project.location}
                          </p>
                          <h3 className="text-2xl font-bold text-slate-900">{project.name}</h3>
                        </header>
                        <ul className="space-y-3 text-sm text-slate-700 sm:text-base">
                          {project.stats.map((stat) => (
                            <li key={stat} className="flex items-start gap-3">
                              <span className="mt-1 text-sky-500" aria-hidden>
                                {"\u2022"}
                              </span>
                              <span>{stat}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="rounded-2xl bg-slate-900/5 px-5 py-4 text-sm font-medium text-slate-800">
                          <span aria-hidden>{icons.sparkles}</span> {project.blurb}
                        </p>
                      </div>
                      <div className={`flex-1 space-y-4 order-1 ${imageOrder}`}>
                        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-lg">
                          <Image
                            src={project.image.src}
                            alt={project.image.alt}
                            width={720}
                            height={540}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-slate-500">
                          Photo Insight
                        </p>
                        <p className="text-sm text-slate-600">{project.image.caption}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12" id="why-invest">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/50 px-8 py-16 shadow-[0_20px_60px_-30px_rgba(56,189,248,0.6)]">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-xl space-y-4">
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Why Invest in These Projects?
                </h2>
                <p className="text-base text-slate-300">
                  Each tower is engineered to outperform typical Grade-A stock through resilient infrastructure, expressive glass facades, and smart building systems that attract multinational anchor tenants.
                </p>
              </div>
              <div className="flex gap-6 rounded-3xl border border-sky-400/20 bg-sky-400/10 p-6 text-sm text-sky-100">
                <div className="flex-1 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">Positioning</p>
                  <p>Stature that signals confidence to investors, regulators, and clients alike.</p>
                </div>
                <div className="hidden w-px bg-sky-400/20 lg:block" aria-hidden />
                <div className="flex-1 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">Performance</p>
                  <p>Efficient floor plates, green engineering, and robust security support enterprise operations.</p>
                </div>
              </div>
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {opportunityPoints.map((point) => (
                <li key={point.title} className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
                  <span className="text-3xl" aria-hidden>
                    {point.icon}
                  </span>
                  <p className="text-lg font-semibold text-white">{point.title}</p>
                  <p className="text-sm text-slate-300">{point.description}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#lead-form"
                className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
              >
                <span aria-hidden>{icons.phone}</span>
                Schedule a Consultation
              </Link>
              <Link
                href="#lead-form"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-300 hover:text-sky-200"
              >
                <span aria-hidden>{icons.chat}</span>
                Chat with Our Sales Team on WhatsApp
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-slate-900/60" id="villayouts">
          <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 sm:px-10 lg:flex-row lg:px-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Floor Plans &amp; Availability
              </h2>
              <p className="text-base text-slate-200 sm:text-lg">
                Flexible office layouts starting from 5,600 sft in Dhaka and 20,000 sft in Chattogram. Configure spaces for retail, offices, showrooms, and corporate headquarters.
              </p>
              <ul className="space-y-4 text-sm text-slate-300 sm:text-base">
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-sky-400" aria-hidden>
                    {"\u2022"}
                  </span>
                  <span>Customizable floor plates to match your operational requirements.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-sky-400" aria-hidden>
                    {"\u2022"}
                  </span>
                  <span>Dedicated zoning for executive offices, collaborative spaces, and premium retail frontage.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-sky-400" aria-hidden>
                    {"\u2022"}
                  </span>
                  <span>Advanced MEP design ready for high-density corporate occupancy.</span>
                </li>
              </ul>
              <div className="grid gap-4 sm:grid-cols-2">
                {brochureLinks.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-sky-400/30 bg-sky-400/10 p-5 text-sm text-sky-100">
                    <p className="text-base font-semibold text-white">{item.title}</p>
                    <p className="mt-2 text-sm">{item.description}</p>
                    <Link
                      href="#lead-form"
                      className="mt-4 inline-flex items-center gap-2 rounded-full border border-sky-300/60 px-4 py-2 text-xs font-semibold text-sky-100 transition hover:border-white/80"
                    >
                      <span aria-hidden>{icons.download}</span>
                      Download Brochure
                    </Link>
                  </div>
                ))}
              </div>
              <Link
                href="#lead-form"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sky-400/40 px-6 py-3 text-sm font-semibold text-sky-200 transition hover:border-sky-200 hover:text-white sm:w-auto"
              >
                <span aria-hidden>{icons.download}</span>
                Download Complete Floor Plans &amp; Brochure
              </Link>
            </div>
            <aside
              id="lead-form"
              className="flex-1 rounded-3xl border border-sky-400/40 bg-slate-950/80 p-8 shadow-[0_30px_80px_-50px_rgba(14,165,233,0.8)] lg:sticky lg:top-24"
            >
              <h3 className="text-xl font-semibold text-white sm:text-2xl">
                <span aria-hidden>{icons.envelope}</span> Request Floor Plans, Pricing &amp; Availability
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Our investment advisors will send you the latest availability, floor plans, and pricing details within one business day.
              </p>
              <form className="mt-8 space-y-5">
                <div className="space-y-2">
                  <label htmlFor="full-name" className="text-sm font-semibold text-slate-200">
                    Full Name
                  </label>
                  <input
                    id="full-name"
                    name="full-name"
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-slate-200">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-200">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="project" className="text-sm font-semibold text-slate-200">
                    Preferred Project
                  </label>
                  <select
                    id="project"
                    name="project"
                    className="w-full appearance-none rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a project
                    </option>
                    <option value="dhaka">Muntasir Howlader Tower (Dhaka)</option>
                    <option value="chattogram">Agrabad City Center (Chattogram)</option>
                    <option value="both">Interested in both</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="space" className="text-sm font-semibold text-slate-200">
                    Required Space Size
                  </label>
                  <input
                    id="space"
                    name="space"
                    type="text"
                    placeholder="e.g. 10,000 sft corporate floor"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-300"
                >
                  <span aria-hidden>{icons.check}</span>
                  Get Instant Brochure &amp; Price List
                </button>
              </form>
            </aside>
          </div>
        </section>

        <section className="bg-white" id="gallery">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-4">
                <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  Architectural Presence, Day &amp; Night
                </h2>
                <p className="max-w-xl text-base text-slate-600">
                  Experience the illuminated facade transitions that keep both towers visible across Dhaka and Chattogram skylines around the clock.
                </p>
              </div>
              <Link
                href="#lead-form"
                className="inline-flex items-center gap-2 rounded-full border border-slate-900 px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white"
              >
                <span aria-hidden>{icons.calendar}</span>
                Arrange a Private Viewing
              </Link>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <figure className="group relative overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <Image
                  src="/images/agrabad-day.jpg"
                  alt="Agrabad City Center day view facade"
                  width={720}
                  height={960}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  priority
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-slate-900/80 to-transparent px-6 py-4 text-sm text-white">
                  <span className="font-semibold uppercase tracking-[0.3em] text-sky-200">Day View</span>
                  <span className="text-slate-200">Accentuated mullions and vertical gardens present a grand civic arrival.</span>
                </figcaption>
              </figure>
              <figure className="group relative overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <Image
                  src="/images/agrabad-night.jpg"
                  alt="Agrabad City Center illuminated night view"
                  width={720}
                  height={960}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-slate-900/80 to-transparent px-6 py-4 text-sm text-white">
                  <span className="font-semibold uppercase tracking-[0.3em] text-amber-300">Night View</span>
                  <span className="text-slate-200">Vibrant LED lighting draws attention across the commercial corridor.</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12" id="location">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 px-8 py-14">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Location Advantages
            </h2>
            <div className="mt-10 grid gap-10 lg:grid-cols-2">
              <div className="space-y-4">
                <h3 className="inline-flex items-center gap-2 text-xl font-semibold text-sky-200">
                  <span aria-hidden>{icons.location}</span>Agrabad City Center &ndash; Chattogram
                </h3>
                <p className="text-base text-slate-200">
                  Located at Agrabad Circle, the heart of Chattogram&apos;s financial and commercial district with direct access to banks, shipping companies, and corporate headquarters.
                </p>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li>Moments from the port, export hubs, and international hotels</li>
                  <li>Dedicated drop-off plaza and VIP concierge arrival experience</li>
                  <li>Rapid connectivity to Shah Amanat International Airport</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="inline-flex items-center gap-2 text-xl font-semibold text-sky-200">
                  <span aria-hidden>{icons.location}</span>Muntasir Howlader Tower &ndash; Gulshan, Dhaka
                </h3>
                <p className="text-base text-slate-200">
                  Premier Gulshan Avenue address surrounded by embassies, international banks, luxury hotels, and diplomatic missions offering unmatched prestige for corporate tenants.
                </p>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li>Immediate proximity to diplomatic zones and elite retail</li>
                  <li>Tier-1 security presence with dual access points</li>
                  <li>Connected to Dhaka&apos;s arterial routes for effortless mobility</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-900/40 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 text-center sm:px-10 sm:text-left lg:px-12">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {icons.rocket} Be Part of Bangladesh&apos;s Next Iconic Business Landmarks
            </h2>
            <p className="text-base text-slate-300 sm:text-lg">
              These premium towers are already in high demand with limited floors available. Secure your office or retail space now.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-start">
            <Link
              href="#lead-form"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:bg-sky-300 sm:w-auto"
            >
              <span aria-hidden>{icons.calendar}</span>
              Book a Site Visit
            </Link>
            <Link
              href="#lead-form"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-300 hover:text-sky-200 sm:w-auto"
            >
              <span aria-hidden>{icons.phone}</span>
              Call for Pricing
            </Link>
            <Link
              href="#lead-form"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-300 hover:text-sky-200 sm:w-auto"
            >
              <span aria-hidden>{icons.chat}</span>
              Chat with Our Sales Team on WhatsApp
            </Link>
          </div>
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Landmark Commercial Estates. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
